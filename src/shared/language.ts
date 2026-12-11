export type AppLanguage = 'en' | 'es';

export const normalizeLang = (lang?: string): AppLanguage => (lang?.startsWith('es') ? 'es' : 'en');
