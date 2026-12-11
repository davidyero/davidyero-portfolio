import React from 'react';
import { SuperPageTemplate } from '../../../../components/SuperPageTemplate/SuperPageTemplate';
import { SuperButton } from '../../../../components/SuperButton/SuperButton';
import { LegalDoc } from '../../Components/LegalDoc/LegalDoc';
import { useLegalDocScreen } from './useLegalDocScreen';
import { type LegalDocScreenProps } from './LegalDocScreen.types';

// Pantalla única de los legales públicos (privacidad, términos y borrado de cuenta).
// Google Play exige una URL pública para pedir el borrado de cuenta sin instalar la app,
// por eso vive junto a los demás legales y no dentro de la app.
export const LegalDocScreen: React.FC<LegalDocScreenProps> = ({ kind }) => {
  const { app, doc, title, subtitle, emptyMessage, backToAppsLabel, goToApps, goToApp } =
    useLegalDocScreen(kind);

  if (!app || !doc) {
    return (
      <SuperPageTemplate variant="doc">
        <div className="legal">
          <p className="legal__empty">{emptyMessage}</p>
          <SuperButton variant="outline" onClick={goToApps}>
            ‹ {backToAppsLabel}
          </SuperButton>
        </div>
      </SuperPageTemplate>
    );
  }

  return (
    <SuperPageTemplate variant="doc">
      <LegalDoc
        title={title}
        subtitle={subtitle}
        lastUpdated={doc.lastUpdated}
        sections={doc.sections}
        appName={app.name}
        onBack={goToApp}
      />
    </SuperPageTemplate>
  );
};
