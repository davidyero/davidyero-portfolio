import { useEffect, useState } from 'react';
import { API_BASE_URL } from './api';

export interface FeatureFlags {
  /** Muestra la sección Blog en el header. */
  blog: boolean;
  /** Muestra la sección Logs (build-in-public) en el header. */
  logs: boolean;
}

/**
 * Interruptores servidos por el dominio `portfolio` del backend y gobernados
 * desde el backoffice. Existen para que Blog y Logs aparezcan en el header solo
 * cuando ya hay entradas que leer, sin esperar a un despliegue.
 *
 * Apagados por defecto a propósito: mientras la respuesta no llega —o si el
 * backend está frío o caído— es mejor no enseñar una sección que lleva a una
 * lista vacía. Aparecen cuando el servidor lo confirma, no antes.
 */
const DEFAULTS: FeatureFlags = { blog: false, logs: false };

// El header se monta de nuevo en cada pantalla. Los flags se guardan en el módulo
// para que Blog y Logs no parpadeen ni se repita la petición al navegar.
let cachedFlags: FeatureFlags | null = null;
let flagsRequest: Promise<FeatureFlags | null> | null = null;

const fetchFlags = async (): Promise<FeatureFlags | null> => {
  try {
    const res = await fetch(`${API_BASE_URL}/portfolio/flags`);
    if (!res.ok) throw new Error(`flags: ${res.status}`);
    const data = (await res.json()) as { flags?: Partial<FeatureFlags> };
    cachedFlags = {
      blog: data.flags?.blog ?? DEFAULTS.blog,
      logs: data.flags?.logs ?? DEFAULTS.logs,
    };
    return cachedFlags;
  } catch {
    // Sin red o con error del servidor se quedan los valores por defecto, y el
    // siguiente montaje lo vuelve a intentar.
    flagsRequest = null;
    return null;
  }
};

export const useFeatureFlags = (): FeatureFlags => {
  const [flags, setFlags] = useState<FeatureFlags>(cachedFlags ?? DEFAULTS);

  useEffect(() => {
    let isMounted = true;
    flagsRequest ??= fetchFlags();
    void flagsRequest.then((loaded) => {
      if (isMounted && loaded) setFlags(loaded);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  return flags;
};
