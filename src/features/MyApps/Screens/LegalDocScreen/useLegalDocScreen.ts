import { normalizeLang } from '../../../../shared/language';
import { useAppFromRoute } from '../../hooks/useAppFromRoute';
import { paths } from '../../../../shared/paths';
import { type LegalDocKind } from './LegalDocScreen.types';

const DOC_FIELD = {
  privacy: 'privacyPolicy',
  terms: 'termsAndConditions',
  deleteAccount: 'accountDeletion',
} as const;

const I18N_KEYS = {
  privacy: { title: 'apps.legal.privacy.title', subtitle: 'apps.legal.privacySubtitle' },
  terms: { title: 'apps.legal.terms.title', subtitle: 'apps.legal.termsSubtitle' },
  deleteAccount: {
    title: 'apps.legal.deleteAccount.title',
    subtitle: 'apps.legal.deleteAccountSubtitle',
  },
} as const;

export const useLegalDocScreen = (kind: LegalDocKind) => {
  const { app, navigate, t, i18n } = useAppFromRoute();
  const lang = normalizeLang(i18n.language);
  const doc = app?.[DOC_FIELD[kind]];

  return {
    app,
    doc: doc ? doc[lang] : undefined,
    title: t(I18N_KEYS[kind].title),
    subtitle: app ? t(I18N_KEYS[kind].subtitle, { app: app.name }) : '',
    emptyMessage: app ? t('apps.legal.notAvailable') : t('apps.notFound'),
    backToAppsLabel: t('apps.legal.backToApps'),
    goToApps: () => navigate(paths.apps),
    goToApp: () => app && navigate(paths.app(app.slug)),
  };
};
