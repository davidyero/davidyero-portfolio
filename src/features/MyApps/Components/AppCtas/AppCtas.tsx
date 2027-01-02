import React from 'react';
import { SuperButton } from '../../../../components/SuperButton/SuperButton';
import { type AppCtasProps } from './AppCtas.types';
import { useAppCtas } from './useAppCtas';
import './AppCtas.scss';

// Botones de salida de una app: App Store, Google Play y su web, siempre en una
// sola línea y a la misma altura. Los comparten la ficha y la landing.
export const AppCtas: React.FC<AppCtasProps> = ({ app, align = 'start' }) => {
  const { t, cta, appStoreImg, googlePlayImg } = useAppCtas(app);

  return (
    <>
      {(cta.showAppStore || cta.showGooglePlay || cta.showWeb) && (
        <div className={`app-ctas app-ctas--${align}`}>
          {cta.showAppStore && (
            <a
              href={app.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="app-ctas__link app-ctas__badge app-ctas__badge--apple"
            >
              <img src={appStoreImg} alt={t('apps.detail.appStore')} />
            </a>
          )}
          {cta.showGooglePlay && (
            <a
              href={app.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="app-ctas__link app-ctas__badge app-ctas__badge--google"
            >
              <img src={googlePlayImg} alt={t('apps.detail.googlePlay')} />
            </a>
          )}
          {cta.showWeb && app.webUrl && (
            <SuperButton
              href={app.webUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="app-ctas__link app-ctas__web"
            >
              {t('apps.detail.goToWeb')}
            </SuperButton>
          )}
        </div>
      )}
      {cta.showRepo && app.repoUrl && (
        <SuperButton
          href={app.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="outline"
        >
          {t('apps.detail.viewRepo')}
        </SuperButton>
      )}
    </>
  );
};
