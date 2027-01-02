import { useTranslation } from 'react-i18next';
import { normalizeLang } from '../../../../shared/language';
import { type EnrichedApp } from '../../Screens/MyAppsScreen/MyAppsScreen.types';
import { resolveAppCtas } from '../../data/registry';
import appStoreEN from '../../../../assets/images/stores/appStoreEN.svg';
import appStoreES from '../../../../assets/images/stores/appStoreES.svg';
import googlePlayEN from '../../../../assets/images/stores/googlePlayIconEN.png';
import googlePlayES from '../../../../assets/images/stores/googleplayIconES.png';

export const useAppCtas = (app: EnrichedApp) => {
  const { t, i18n } = useTranslation();
  const isEs = normalizeLang(i18n.language) === 'es';

  return {
    t,
    cta: resolveAppCtas(app),
    appStoreImg: isEs ? appStoreES : appStoreEN,
    googlePlayImg: isEs ? googlePlayES : googlePlayEN,
  };
};
