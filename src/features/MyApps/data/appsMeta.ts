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
    // La misma en Google Play y App Store (desde el 2026-12-23).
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
    // Google Play 1.0.2; App Store 1.0.1.
    version: '1.0.2',
  },
  pronostigol: {
    platforms: ['ios', 'android'],
    status: 'offline',
    category: 'sports',
    tech: ['React Native', 'TypeScript', 'Node'],
    version: '1.0.6',
  },
  superlineup: {
    platforms: ['android', 'ios'],
    status: 'live',
    category: 'sports',
    tech: ['React Native', 'TypeScript'],
    // Google Play 1.0.1; App Store 1.0.0.
    version: '1.0.1',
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
    version: '0.9.0',
    webUrl: 'https://www.encuentra-tu-mascota.com/',
    featured: true,
  },
  'my-link-hub': {
    platforms: ['web'],
    status: 'live',
    category: 'productivity',
    tech: ['React', 'TypeScript'],
    version: '2.21.0',
    webUrl: 'https://www.my-link-hub.com',
  },
  splitio: {
    // Versión de la app móvil (2.1.5 en Google Play y App Store). La web va aparte (0.44.x).
    platforms: ['web', 'ios', 'android'],
    status: 'live',
    category: 'utility',
    tech: ['React', 'React Native', 'TypeScript', 'Vite', 'Node'],
    version: '2.1.5',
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
    version: '1.0.1',
  },
  'cop-moneda-colombiana': {
    platforms: ['android', 'ios'],
    status: 'live',
    category: 'utility',
    tech: ['React Native', 'TypeScript', 'AdMob'],
    version: '1.1.0',
  },
  'player-radar': {
    platforms: ['android'],
    status: 'live',
    category: 'sports',
    tech: ['React Native', 'TypeScript', 'RevenueCat'],
    version: '1.0.0',
  },
  'agenda-pilates': {
    // Web + app de miembros en Google Play (2.0.0). La versión es la de la web.
    platforms: ['web', 'android'],
    status: 'live',
    category: 'productivity',
    tech: ['React', 'TypeScript', 'Vite', 'React Native', 'Node'],
    version: '0.141.0',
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
};
