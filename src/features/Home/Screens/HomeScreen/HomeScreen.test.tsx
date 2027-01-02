import React from 'react';
import { act, render, renderHook, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '../../../../i18n';
import { CONTACT_DETAILS, SOCIAL_LINKS } from '../../../../shared/contact';
import { HomeScreen } from './HomeScreen';
import { useHomeScreen } from './useHomeScreen';

test('la fila de LinkedIn enseña el mismo usuario que enlaza', () => {
  render(
    <MemoryRouter>
      <HomeScreen />
    </MemoryRouter>
  );
  const row = screen.getByText(CONTACT_DETAILS.linkedinDisplay).closest('a');
  expect(row).toHaveAttribute('href', SOCIAL_LINKS.linkedin);
  expect(SOCIAL_LINKS.linkedin).toContain(CONTACT_DETAILS.linkedinDisplay);
});

test('la home no se vuelve a renderizar sola', () => {
  vi.useFakeTimers();
  try {
    let renders = 0;
    renderHook(() => {
      renders += 1;
      return useHomeScreen();
    });
    const initial = renders;
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(renders).toBe(initial);
  } finally {
    vi.useRealTimers();
  }
});
