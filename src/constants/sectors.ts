// Home "use cases by sector" cards: where each card links. Copy lives in i18n (landing.sectors).
// A card links to an existing page in the visitor's language; without one it goes to the home
// contact section with ?interesse=<id>, so no empty placeholder pages are created.
import { SERIGRAFIE_PATH } from './verticals/serigrafie';
import type { Language } from '../types/language';

export type SectorKey = 'serigrafie' | 'frontDesk' | 'preventivi' | 'studiProfessionali' | 'documentazione';

type SectorLink =
  | { kind: 'italianOnly'; path: string } // page exists only in Italian: same URL in every language
  | { kind: 'localized'; route: string } // page exists in every language as /<lang><route>
  | { kind: 'contact'; interest: string }; // no page yet: contact section of the home

export const SECTORS: Array<{ key: SectorKey; link: SectorLink }> = [
  { key: 'serigrafie', link: { kind: 'italianOnly', path: SERIGRAFIE_PATH } },
  { key: 'frontDesk', link: { kind: 'localized', route: '/voice-agent-cagliari' } },
  { key: 'preventivi', link: { kind: 'localized', route: '/preventivi-edilizia-cagliari' } },
  { key: 'studiProfessionali', link: { kind: 'localized', route: '/email-automation' } },
  { key: 'documentazione', link: { kind: 'contact', interest: 'assistente-documentazione' } },
];

export function sectorHref(link: SectorLink, language: Language): string {
  switch (link.kind) {
    case 'italianOnly':
      return link.path;
    case 'localized':
      return `/${language}${link.route}`;
    case 'contact':
      return `/${language}?interesse=${link.interest}#contact`;
  }
}
