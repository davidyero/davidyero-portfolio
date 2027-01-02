import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import i18n from '../../i18n';
import { HomeScreen } from '../../features/Home/Screens/HomeScreen/HomeScreen';

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn(async () => new Response('{}', { status: 200 })));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test.each([
  { lang: 'es', menu: 'Menú', theme: /^Cambiar a tema (claro|oscuro)$/, about: 'sobre-mí/' },
  { lang: 'en', menu: 'Menu', theme: /^Switch to (light|dark) theme$/, about: 'about-me/' },
])('header y fila «sobre mí» siguen el idioma ($lang)', async ({ lang, menu, theme, about }) => {
  await i18n.changeLanguage(lang);
  render(
    <MemoryRouter>
      <HomeScreen />
    </MemoryRouter>
  );
  expect(screen.getByRole('button', { name: menu })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: theme })).toBeInTheDocument();
  expect(screen.getByText(about)).toBeInTheDocument();
});
