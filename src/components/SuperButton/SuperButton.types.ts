import { type AnchorHTMLAttributes, type ButtonHTMLAttributes } from 'react';

interface SuperButtonBaseProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  fullWidth?: boolean;
}

interface SuperButtonActionProps
  extends SuperButtonBaseProps, ButtonHTMLAttributes<HTMLButtonElement> {
  href?: undefined;
  isLoading?: boolean;
}

/** Con `href` se pinta como enlace: no tiene estado de carga ni deshabilitado. */
interface SuperButtonLinkProps
  extends SuperButtonBaseProps, AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  isLoading?: undefined;
  disabled?: undefined;
}

export type SuperButtonProps = SuperButtonActionProps | SuperButtonLinkProps;
