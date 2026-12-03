// Instagram preview on the homepage: a self-hosted grid, so no third-party script or tracker loads.
// Each tile is a photo already on the site plus the link it opens. To show a specific post, set `url`
// to that post's link (https://www.instagram.com/p/…/). Keep exactly 6 tiles.

import type { L } from './products';

export const instagramProfile = 'https://www.instagram.com/tattva_3d/';

export interface InstagramTile {
  src: string;
  alt: L;
  url?: string;
}

const IMG = '~/assets/images/Gallery';

export const instagramTiles: InstagramTile[] = [
  {
    src: `${IMG}/photo_cube/photo-cube.jpg`,
    alt: { en: 'Glowing photo cube lightbox', fr: 'Cube photo lumineux allumé', da: 'Lysende fototerning' },
  },
  {
    src: `${IMG}/custom/pi-nas-case.jpg`,
    alt: { en: 'Custom 3D printed case for a Raspberry Pi NAS', fr: 'Boîtier imprimé en 3D sur mesure pour un NAS Raspberry Pi', da: '3D-printet kabinet til en Raspberry Pi NAS' },
  },
  {
    src: `${IMG}/maps_cityscapes/trieste.jpg`,
    alt: { en: 'Multicolour 3D map of Trieste', fr: 'Carte 3D multicolore de Trieste', da: '3D-kort over Trieste i flere farver' },
  },
  {
    src: `${IMG}/custom/earrings.jpg`,
    alt: { en: 'Earrings designed from a hand sketch', fr: 'Boucles d’oreilles conçues d’après un croquis', da: 'Øreringe designet ud fra en håndtegning' },
  },
  {
    src: `${IMG}/lamps/mini-lamps.jpg`,
    alt: { en: 'Four lit mini lamps', fr: 'Quatre mini-lampes allumées', da: 'Fire tændte minilamper' },
  },
  {
    src: `${IMG}/custom/vent-adapter.jpg`,
    alt: { en: 'Replacement window vent adapters', fr: 'Adaptateurs de rechange pour une ventilation de fenêtre', da: 'Nye adaptere til en vinduesventil' },
  },
];
