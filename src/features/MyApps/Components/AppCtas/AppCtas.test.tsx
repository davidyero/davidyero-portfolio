import React from 'react';
import { render, screen } from '@testing-library/react';
import i18n from '../../../../i18n';
import { appsRegistry, getAppBySlug, getAppContent } from '../../data/registry';
import { type EnrichedApp } from '../../Screens/MyAppsScreen/MyAppsScreen.types';
import { AppCtas } from './AppCtas';

const find = (slug: string): EnrichedApp => {
  const app = getAppBySlug(slug);
  if (!app) throw new Error(`Falta la app ${slug}`);
  return app;
};

test.each([
  ['es', 'Ir a web'],
  ['en', 'Go to website'],
])('Splitio enseña sus tres enlaces en la misma fila (%s)', async (lang, label) => {
  await i18n.changeLanguage(lang);
  const app = find('splitio');
  const { container } = render(<AppCtas app={app} />);

  expect(screen.getByRole('link', { name: label })).toHaveAttribute('href', app.webUrl);
  const hrefs = Array.from(container.querySelectorAll('.app-ctas > a')).map((a) =>
    a.getAttribute('href')
  );
  expect(hrefs).toEqual([app.appStoreUrl, app.playStoreUrl, app.webUrl]);
});

test('Gazella enlaza a su web', () => {
  const { container } = render(<AppCtas app={find('gazella')} />);
  expect(container.querySelector('a[href="https://gazella.run"]')).not.toBeNull();
});

test('«Ver repo» es un enlace, sin un botón dentro', async () => {
  await i18n.changeLanguage('es');
  const repoUrl = 'https://github.com/davidyero/ejemplo';
  const { container } = render(<AppCtas app={{ ...find('gazella'), repoUrl }} />);

  expect(screen.getByRole('link', { name: i18n.t('apps.detail.viewRepo') })).toHaveAttribute(
    'href',
    repoUrl
  );
  expect(container.querySelector('button')).toBeNull();
});

test('una app fuera de servicio no ofrece descarga', () => {
  const { container } = render(<AppCtas app={find('pronostigol')} />);
  expect(container.querySelector('a')).toBeNull();
});

test('las apps retiradas no están en el catálogo', () => {
  const slugs = appsRegistry.map((a) => a.slug).join(' ');
  expect(slugs).not.toMatch(/golazzo|got-?tasks/);
});

test.each(['splitio', 'taskmaster', 'pronostigol'])(
  'el changelog de %s empieza por la versión publicada',
  (slug) => {
    const { version } = find(slug);
    expect(getAppContent(slug, 'es')?.changelog[0].version).toBe(version);
    expect(getAppContent(slug, 'en')?.changelog[0].version).toBe(version);
  }
);
