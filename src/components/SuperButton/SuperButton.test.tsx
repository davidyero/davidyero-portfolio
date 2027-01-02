import React from 'react';
import { render, screen } from '@testing-library/react';
import { SuperButton } from './SuperButton';

test('con href se pinta como enlace y conserva las clases del botón', () => {
  render(
    <SuperButton href="https://davidyero.com" variant="outline" className="extra">
      Abrir
    </SuperButton>
  );
  const link = screen.getByRole('link', { name: 'Abrir' });
  expect(link).toHaveAttribute('href', 'https://davidyero.com');
  expect(link).toHaveClass('super-button', 'super-button--outline', 'super-button--medium', 'extra');
  expect(screen.queryByRole('button')).toBeNull();
});

test('sin href sigue siendo un botón y se bloquea al cargar', () => {
  render(<SuperButton isLoading>Enviar</SuperButton>);
  expect(screen.getByRole('button', { name: 'Enviar' })).toBeDisabled();
});
