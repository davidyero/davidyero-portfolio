// Enlaces y correo publicos del sitio, en un solo sitio para no repetirlos en
// el pie, la home y la vista Sobre mi.
//
// Contacto único de todo el ecosistema (regla de David 2026-12-10): solo
// support@davidyero.com y +57 311 2222657. Ningún otro correo ni teléfono.
export const CONTACT_EMAIL = 'support@davidyero.com';

// Perfiles públicos, en un solo sitio. El orden es el de la fila de iconos de
// la home. Si cambia un handle, se cambia aquí y no en cada vista.
export const SOCIAL_LINKS = {
  github: 'https://github.com/davidyero',
  instagram: 'https://www.instagram.com/DavidyeroDev',
  tiktok: 'https://www.tiktok.com/@davidyerodev',
  youtube: 'https://www.youtube.com/@davidyero',
  twitter: 'https://x.com/davidyeroDev',
  linkedin: 'https://www.linkedin.com/in/davidyepesro/',
  whatsapp: 'https://wa.me/573112222657',
} as const;

export type SocialNetwork = keyof typeof SOCIAL_LINKS;

/**
 * Construye el `mailto:` del bloque de contacto. La direccion que teclea el
 * visitante viaja en el cuerpo, no en el remitente: el remitente lo pone su
 * propio cliente de correo, y escribirlo en `from` no funcionaria.
 */
export const buildContactMailto = (visitorEmail: string, subject: string): string => {
  const body = visitorEmail.trim() ? `\n\n---\n${visitorEmail.trim()}` : '';
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

/** Datos de la sección Contacto: el mismo contacto único de todo el sitio. */
export const CONTACT_DETAILS = {
  whatsappDisplay: '+57 311 222 2657',
  email: CONTACT_EMAIL,
  linkedinDisplay: 'in/davidyepesro',
} as const;
