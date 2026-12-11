export type LegalDocKind = 'privacy' | 'terms' | 'deleteAccount';

export interface LegalDocScreenProps {
  kind: LegalDocKind;
}
