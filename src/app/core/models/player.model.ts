export type ProfileStatus = 'draft' | 'basic_report' | 'consent_pending' | 'authorized';

export type Position =
  | 'GK' | 'CB' | 'RB' | 'LB' | 'CDM' | 'CM' | 'CAM' | 'RM' | 'LM' | 'CF' | 'SS';

/** Subconjunto de PlayerProfile (API ScoutFlow) que usa esta interfaz. */
export interface Player {
  id: string;
  status: ProfileStatus;
  alias?: string;
  knownName?: string;
  currentClub: string;
  currentCategory: string;
  positions: Position[];
  tags?: string[];
  updatedAt: string;
}

export const STATUS_LABELS: Record<ProfileStatus, string> = {
  draft: 'Borrador',
  basic_report: 'Informe básico',
  consent_pending: 'Pendiente de consentimiento',
  authorized: 'Autorizado',
};
