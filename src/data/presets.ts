export interface PresetProfile {
  id: string;
  name: string;
  role: string;
  clearance: string; // e.g. "10"
  badgeNumber: string; // e.g. "TS-001-000"
  photoUrl: string | null;
  avatarUrl: string | null;
  altText: string;
}

export const PRESET_PROFILES: PresetProfile[] = [
  {
    id: 'tony-stark',
    name: 'TONY STARK',
    role: 'CEO/OWNER',
    clearance: '10',
    badgeNumber: 'TS-001-000',
    photoUrl: '/presets/tony-stark-badge-portrait.jpg',
    avatarUrl: '/presets/tony-stark-avatar.jpg',
    altText: 'Tony Stark Stark Industries CEO security ID badge portrait',
  },
  {
    id: 'virginia-potts',
    name: 'VIRGINIA POTTS',
    role: 'CHIEF EXECUTIVE OFFICER',
    clearance: '10',
    badgeNumber: 'VP-002-000',
    photoUrl: '/presets/pepper-potts-badge-portrait.jpg',
    avatarUrl: '/presets/pepper-potts-avatar.jpg',
    altText: 'Virginia Pepper Potts Stark Industries CEO security ID badge portrait',
  },
  {
    id: 'peter-parker',
    name: 'PETER PARKER',
    role: 'RESEARCH INTERN',
    clearance: '3',
    badgeNumber: 'SI-118-PP',
    photoUrl: '/presets/peter-parker-badge-portrait.jpg',
    avatarUrl: '/presets/peter-parker-avatar.jpg',
    altText: 'Peter Parker Stark Industries research intern ID badge portrait',
  },
];
