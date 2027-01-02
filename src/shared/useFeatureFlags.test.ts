import { renderHook, waitFor } from '@testing-library/react';

const okResponse = () =>
  new Response(JSON.stringify({ flags: { blog: true, logs: true } }), { status: 200 });

// La caché vive en el módulo: cada test importa una copia limpia.
const loadHook = async () => {
  vi.resetModules();
  return (await import('./useFeatureFlags')).useFeatureFlags;
};

afterEach(() => {
  vi.unstubAllGlobals();
});

test('al remontar conserva los flags y no repite la petición', async () => {
  const fetchMock = vi.fn(async () => okResponse());
  vi.stubGlobal('fetch', fetchMock);
  const useFeatureFlags = await loadHook();

  const first = renderHook(() => useFeatureFlags());
  expect(first.result.current).toEqual({ blog: false, logs: false });
  await waitFor(() => expect(first.result.current.blog).toBe(true));
  first.unmount();

  const seen: boolean[] = [];
  renderHook(() => {
    const flags = useFeatureFlags();
    seen.push(flags.blog);
    return flags;
  });
  expect(seen[0]).toBe(true);
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

test('si la petición falla, el siguiente montaje la reintenta', async () => {
  const fetchMock = vi
    .fn<() => Promise<Response>>()
    .mockRejectedValueOnce(new Error('sin red'))
    .mockImplementation(async () => okResponse());
  vi.stubGlobal('fetch', fetchMock);
  const useFeatureFlags = await loadHook();

  const first = renderHook(() => useFeatureFlags());
  await new Promise((resolve) => setTimeout(resolve, 0));
  expect(first.result.current.blog).toBe(false);
  first.unmount();

  const second = renderHook(() => useFeatureFlags());
  await waitFor(() => expect(second.result.current.blog).toBe(true));
  expect(fetchMock).toHaveBeenCalledTimes(2);
});
