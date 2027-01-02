import { type EnrichedApp } from '../../Screens/MyAppsScreen/MyAppsScreen.types';

export interface AppCtasProps {
  app: EnrichedApp;
  /** Alineación de la fila: a la izquierda en la ficha, centrada en la landing. */
  align?: 'start' | 'center';
}
