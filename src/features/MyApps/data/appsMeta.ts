import { type AppMeta } from '../Screens/MyAppsScreen/MyAppsScreen.types';

// Hub metadata per app (non-text where possible). Keyed by slug.
// Adding a new app = add its entry here + its object in appsData.ts.
export const appsMeta: Record<string, AppMeta> = {
  gazella: {
    // Web v2 y app móvil v2 (2.4.1 en App Store y Google Play desde el 2026-11-19).
    platforms: ['web', 'ios', 'android'],
    status: 'live',
    category: 'sports',
    tech: ['React', 'React Native', 'TypeScript', 'Node'],
    version: '2.4.1',
    webUrl: 'https://gazella.run',
  },
  youtime: {
    platforms: ['android', 'ios'],
    status: 'live',
    category: 'utility',
    tech: ['React Native', 'TypeScript'],
    // Play 1.6.0; App Store aún en 1.4.2 (la 1.6.0 está en revisión).
    version: '1.6.0',
  },
  'festivos-del-mundo': {
    platforms: ['ios', 'android'],
    status: 'live',
    category: 'utility',
    tech: ['React Native', 'TypeScript'],
    version: '3.1.3',
  },
  taskmaster: {
    platforms: ['ios', 'android'],
    status: 'live',
    category: 'productivity',
    tech: ['React Native', 'Expo', 'TypeScript', 'Node'],
    version: '3.5.0',
  },
  pronostigol: {
    platforms: ['ios', 'android'],
    status: 'offline',
    category: 'sports',
    tech: ['React Native', 'TypeScript', 'Node'],
    version: '1.0.0',
  },
  superlineup: {
    platforms: ['android', 'ios'],
    status: 'live',
    category: 'sports',
    tech: ['React Native', 'TypeScript'],
  },
  'football-cup-simulator': {
    platforms: ['android', 'ios'],
    status: 'live',
    category: 'sports',
    tech: ['React Native', 'TypeScript', 'Zustand'],
    // La publicada en App Store y Google Play (5.1.0 desde el 2026-09-09).
    version: '5.1.0',
    featured: true,
    // Las cifras van en la ficha de la app de la que salen, no en el hero:
    // sueltas arriba parecian del portfolio entero.
    reachKey: 'apps.reach.footballCupSimulator',
  },
  'encuentra-tu-mascota': {
    platforms: ['web'],
    status: 'live',
    category: 'utility',
    tech: ['React', 'TypeScript', 'Vite', 'Node'],
    version: '0.7.0',
    webUrl: 'https://www.encuentra-tu-mascota.com/',
    featured: true,
  },
  'my-link-hub': {
    platforms: ['web'],
    status: 'live',
    category: 'productivity',
    tech: ['React', 'TypeScript'],
    webUrl: 'https://www.my-link-hub.com',
  },
  splitio: {
    // Versión de la app móvil (Play 2.1.4; App Store 2.0.0). La web va aparte (0.37.x).
    platforms: ['web', 'ios', 'android'],
    status: 'live',
    category: 'utility',
    tech: ['React', 'React Native', 'TypeScript', 'Vite', 'Node'],
    version: '2.1.4',
    webUrl: 'https://www.splitio.net/',
  },
  'mis-pagos': {
    platforms: ['web'],
    status: 'live',
    category: 'utility',
    tech: ['Next.js', 'React', 'TypeScript', 'Node'],
    version: '0.1.50',
    webUrl: 'https://www.mispagos.co/',
    featured: true,
  },
  habitflow: {
    platforms: ['ios', 'android'],
    status: 'live',
    category: 'productivity',
    tech: ['React Native', 'TypeScript', 'RevenueCat'],
    // Play 1.2.0; en App Store aún sin publicar.
    version: '1.2.0',
  },
  'trainflow-ai': {
    platforms: ['ios', 'android'],
    status: 'live',
    category: 'sports',
    tech: ['React Native', 'TypeScript', 'RevenueCat'],
    version: '1.0.0',
  },
  'cop-moneda-colombiana': {
    platforms: ['android', 'ios'],
    status: 'live',
    category: 'utility',
    tech: ['React Native', 'TypeScript', 'AdMob'],
    version: '0.1.0',
  },
  'player-radar': {
    platforms: ['android'],
    status: 'live',
    category: 'sports',
    tech: ['React Native', 'TypeScript', 'RevenueCat'],
    version: '1.0.0',
  },
  'agenda-pilates': {
    // Web + app de miembros en Google Play.
    platforms: ['web', 'android'],
    status: 'live',
    category: 'productivity',
    tech: ['React', 'TypeScript', 'Vite', 'React Native', 'Node'],
    version: '0.99.35',
    webUrl: 'https://www.agendapilates.com/landing',
  },
  'presidente-simulator': {
    // Sin webUrl todavia: el repo esta publicado pero la app de Amplify aun no
    // existe, y anunciar un enlace que no abre es peor que decir "pronto".
    platforms: ['web'],
    status: 'soon',
    category: 'entertainment',
    tech: ['React', 'TypeScript', 'Vite', 'Zustand'],
    version: '0.2.0',
  },
  lingovida: {
    // En desarrollo: aún sin tiendas ni web publicada. Se da de alta para servir
    // su política de privacidad y la página de borrado de cuenta.
    platforms: ['android', 'ios', 'web'],
    status: 'soon',
    category: 'productivity',
    tech: ['React Native', 'React', 'TypeScript', 'Node'],
    version: '0.3.2',
  },
  supereaglemail: {
    // En desarrollo (beta interna): sin tiendas. Se da de alta para servir sus
    // legales. Antes Coolmail.
    // Web provisional en Cloudflare (supereaglemail.davidyero.dev).
    platforms: ['android', 'ios', 'web'],
    status: 'soon',
    category: 'productivity',
    tech: ['React Native', 'React', 'TypeScript', 'Node'],
    version: '0.1.0',
    webUrl: 'https://supereaglemail.davidyero.dev',
  },
};
