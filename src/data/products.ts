// Single source of truth for categories, add-ons, products and prices (English + Danish).
// The catalog, product pages, price list, order form and structured data all read from this file,
// so changing a price is a one-line edit here.
//
// Images are '~/assets/images/...' paths (resolved with findImage from ~/utils/images).
// An empty `images` array means "no photo yet": show the PhotoComingSoon placeholder.
// Danish text comes from private/da-copy.md. Anything still marked [DA] is waiting for a translation.
// French: no per-image French alt text yet; imageAlt builds one from the product name.

import type { Lang } from '../i18n/translations';
import { withTrailingSlash } from '../utils/slash';

export type { Lang };
/** A string in every site language */
export type L = Record<Lang, string>;

export const currency = 'DKK';

export type CategoryId = 'photo-gifts' | 'places' | 'lights';
export type AddonId = 'glow' | 'nfc' | 'giftbox';

export interface ProductImage {
  src: string;
  /** Descriptive English alt text, also used in structured data */
  alt: string;
  /** Danish alt text; defaults to "{Danish name} – 3D-printet af tattva-3d i Aalborg" */
  altDa?: string;
}

export interface Category {
  id: CategoryId;
  name: L;
  tagline: L;
  description: L;
  /** Short "How it's made" line (product language, no technique names) */
  howItsMade?: L;
  /** Page title and meta description; {from} is replaced with the lowest price */
  seo: { title: L; description: L };
  /** "See all …" link and "More …" heading */
  seeAll: L;
  more: L;
  /** Cover photo for category cards on the homepage */
  image?: ProductImage;
}

export interface Addon {
  id: AddonId;
  name: L;
  price: number;
  description?: L;
}

export interface Product {
  id: string;
  /** null for the custom / business quote entry, which isn't in a category */
  category: CategoryId | null;
  name: L;
  shortDescription: L;
  /** Price in DKK; null means "price on quote" */
  price: number | null;
  /** Multi-buy price, e.g. 3 for 229 kr. Shown as a price note and used by the order estimate */
  bundle?: { quantity: number; price: number };
  /** English options drive needsPhoto(); keep both languages in the same order */
  options: L[];
  addons: AddonId[];
  images: ProductImage[];
  available: boolean;
}

export const categories: Category[] = [
  {
    id: 'photo-gifts',
    name: { en: 'Photo Gifts', fr: 'Cadeaux photo', da: 'Fotogaver' },
    tagline: { en: 'Your photo, made into something you can hold', fr: 'Votre photo, en un objet à garder', da: 'Dit billede som noget, du kan holde i hånden' },
    description: {
      en: 'Send us a photo or a few words and we turn it into a keychain, magnet, bookmark, glow panel or photo cube. You see a preview before anything is printed.',
      fr: 'Envoyez-nous une photo ou quelques mots, et nous en faisons un porte-clés, un magnet, un marque-page, un panneau lumineux ou un cube photo. Vous voyez un aperçu avant toute impression.',
      da: 'Gør dit yndlingsbillede til en gave, der holder. Nøgleringe, køleskabsmagneter, bogmærker og lysbokse med dine egne fotos – en personlig gave til fødselsdag, jul eller bare fordi.',
    },
    howItsMade: {
      en: 'Printed in layers of colour so your photo appears in the plastic.',
      fr: 'Imprimé en couches de couleur, pour que votre photo apparaisse dans la matière.',
      da: 'Printet i lag af farve, så dit billede kommer til syne i selve materialet.',
    },
    seo: {
      title: { en: 'Photo Gifts', fr: 'Cadeaux photo', da: 'Fotogaver' },
      description: {
        en: 'Your photo, made into something you can hold. Photo Gifts from {from}, 3D printed to order in Aalborg.',
        fr: 'Votre photo, en un objet à garder. Cadeaux photo à partir de {from}, imprimés en 3D sur commande à Aalborg.',
        da: 'Gave med billede: nøglering, køleskabsmagnet, bogmærke og lysboks med dine egne fotos. Fra {from}, 3D-printet i Aalborg.',
      },
    },
    seeAll: { en: 'See all photo gifts →', fr: 'Voir tous les cadeaux photo →', da: 'Se alle fotogaver →' },
    more: { en: 'More photo gifts', fr: 'Plus de cadeaux photo', da: 'Flere fotogaver' },
    image: {
      src: '~/assets/images/Gallery/keychain/PHOTO-2025-09-21-11-54-36.jpg',
      alt: '3D printed keychain cut to the outline of a dog, made from a photo',
      altDa: 'Fotogaver – 3D-printet af tattva-3d i Aalborg',
    },
  },
  {
    id: 'places',
    name: { en: 'Places', fr: 'Lieux', da: '3D-kort' },
    tagline: { en: 'Any place on Earth, in 3D', fr: 'N’importe quel lieu sur Terre, en 3D', da: 'Ethvert sted på jorden, i 3D' },
    description: {
      en: 'Turn any place on Earth into a 3D art piece. The mountain range you hiked, the city you grew up in, a dream destination, or a spot with a special memory — we source the real terrain data and print it with precision. Share a place name, coordinates or a rough area, and we handle everything else.',
      fr: 'Transformez n’importe quel lieu sur Terre en une œuvre en 3D. Les montagnes que vous avez parcourues, la ville de votre enfance, une destination de rêve ou un endroit chargé de souvenirs : nous utilisons les vraies données du terrain et l’imprimons avec précision. Donnez-nous un nom de lieu, des coordonnées ou une zone approximative, et nous nous occupons du reste.',
      da: 'Gør et sted, der betyder noget, til et lille kunstværk i 3D. Byen, du voksede op i, bjerget, du besteg, eller stedet, hvor I mødtes – vi bruger rigtige kortdata og printer det præcist. Send et stednavn, koordinater eller et omtrentligt område, så klarer vi resten. Et 3D-kort over Aalborg, din hjemby eller jeres feriested er en gave, der bliver hængende.',
    },
    seo: {
      title: { en: 'Places', fr: 'Lieux', da: '3D-kort' },
      description: {
        en: 'Any place on Earth, in 3D. Places from {from}, 3D printed to order in Aalborg.',
        fr: 'N’importe quel lieu sur Terre, en 3D. Lieux à partir de {from}, imprimés en 3D sur commande à Aalborg.',
        da: 'Din by, dit sted, i 3D: et 3D-printet kort over ethvert sted på jorden. Fra {from}, lavet på bestilling i Aalborg.',
      },
    },
    seeAll: { en: 'See all places →', fr: 'Voir tous les lieux →', da: 'Se alle 3D-kort →' },
    more: { en: 'More places', fr: 'Plus de lieux', da: 'Flere 3D-kort' },
    image: {
      src: '~/assets/images/Gallery/maps_cityscapes/trieste.jpg',
      alt: 'Multicolour 3D printed map of Trieste with the blue sea and city streets, in a dark frame',
      altDa: '3D-kort – 3D-printet af tattva-3d i Aalborg',
    },
  },
  {
    id: 'lights',
    name: { en: 'Lights', fr: 'Lumières', da: 'Lamper' },
    tagline: { en: 'Lamps and lightboxes that glow', fr: 'Lampes et boîtes lumineuses qui brillent', da: 'Lamper og lysbokse, der lyser' },
    description: {
      en: 'Add character to your space. Choose a compact mini lamp for a desk or bedside, a full-size lamp for your living room, or a lightbox with your own text or logo. Each one casts a warm, cosy glow — and makes a genuinely unique gift.',
      fr: 'Donnez du caractère à votre intérieur. Choisissez une mini-lampe pour le bureau ou la table de chevet, une grande lampe pour le salon, ou une boîte lumineuse avec votre texte ou votre logo. Chacune diffuse une lumière douce et chaleureuse, et fait un cadeau vraiment unique.',
      da: 'Giv dit hjem lidt ekstra hygge. Vælg en lille lampe til skrivebordet eller natbordet, en større lampe til stuen eller en lysboks med din egen tekst eller dit logo. Hver enkelt giver et varmt, hyggeligt lys – og er en gave, ingen andre har.',
    },
    seo: {
      title: { en: 'Lights', fr: 'Lumières', da: 'Lamper og lysbokse' },
      description: {
        en: 'Lamps and lightboxes that glow. Lights from {from}, 3D printed to order in Aalborg.',
        fr: 'Lampes et boîtes lumineuses qui brillent. Lumières à partir de {from}, imprimées en 3D sur commande à Aalborg.',
        da: '3D-printede lamper og lysbokse med din tekst eller dit logo. Fra {from}, lavet på bestilling i Aalborg.',
      },
    },
    seeAll: { en: 'See all lights →', fr: 'Voir toutes les lumières →', da: 'Se alle lamper →' },
    more: { en: 'More lights', fr: 'Plus de lumières', da: 'Flere lamper' },
    image: {
      src: '~/assets/images/Gallery/lamps/mini-lamps.jpg',
      alt: 'Four lit 3D printed mini lamps in yellow, gold and blue',
      altDa: 'Lamper – 3D-printet af tattva-3d i Aalborg',
    },
  },
];

export const addons: Addon[] = [
  {
    id: 'glow',
    name: { en: 'Glow-in-the-dark finish', fr: 'Finition phosphorescente', da: 'Selvlysende finish' },
    price: 29,
    description: {
      en: 'Absorbs light during the day and glows softly in the dark.',
      fr: 'Absorbe la lumière pendant la journée et brille doucement dans le noir.',
      da: 'Opsuger lys i løbet af dagen og lyser svagt i mørket.',
    },
  },
  {
    id: 'nfc',
    name: { en: 'NFC tag (tap to share a link or contact)', fr: 'Puce NFC (un contact pour partager un lien ou vos coordonnées)', da: 'NFC-tag (del et link eller din kontakt med et tap)' },
    price: 39,
    description: {
      en: 'Tap any NFC-enabled phone to it to instantly share a contact, link or social profile — no app needed. Works with all modern smartphones.',
      fr: 'Approchez un téléphone compatible NFC pour partager aussitôt un contact, un lien ou un profil, sans application. Fonctionne avec tous les smartphones récents.',
      da: 'Hold en telefon med NFC mod den, og del straks din kontakt, et link eller din profil på sociale medier – uden app. Virker med alle nyere smartphones.',
    },
  },
  { id: 'giftbox', name: { en: 'Gift box', fr: 'Boîte cadeau', da: 'Gaveæske' }, price: 19 },
];

/** Shown on products that need a customer photo */
export const photoTip: L = {
  en: 'A high-resolution photo works best (at least 1000 px). You can email it after sending your order.',
  fr: 'Une photo en haute résolution donne le meilleur résultat (au moins 1000 px). Vous pouvez l’envoyer par e-mail après votre commande.',
  da: 'Et billede i høj opløsning giver det bedste resultat (mindst 1000 px). Du kan sende det på mail, når du har sendt din bestilling.',
};

const IMG = '~/assets/images/Gallery';

export const products: Product[] = [
  // Photo Gifts
  {
    id: 'name-keychain',
    category: 'photo-gifts',
    name: { en: 'Name keychain', fr: 'Porte-clés prénom', da: 'Nøglering med navn' },
    shortDescription: {
      en: 'A keychain with your name or short text, printed in the colour you pick.',
      fr: 'Un porte-clés avec votre prénom ou un court texte, dans la couleur de votre choix.',
      da: 'En nøglering med dit navn eller en kort tekst, printet i den farve, du vælger.',
    },
    price: 49,
    options: [
      { en: 'Your text', fr: 'Votre texte', da: 'Din tekst' },
      { en: 'Colour from stock', fr: 'Couleur en stock', da: 'Farve fra lager' },
    ],
    addons: ['nfc', 'giftbox'],
    images: [
      { src: '~/assets/images/Models/After_BM_Keychain.jpg', alt: 'Round black-and-white 3D printed keychains with the Beyond Music logo' },
    ],
    available: true,
  },
  {
    id: 'photo-keychain',
    category: 'photo-gifts',
    name: { en: 'Photo keychain', fr: 'Porte-clés photo', da: 'Nøglering med billede' },
    shortDescription: {
      en: 'Your favourite photo, printed as a keychain to carry every day.',
      fr: 'Votre photo préférée en porte-clés, à garder sur vous tous les jours.',
      da: 'Dit yndlingsbillede som nøglering, du kan have med overalt.',
    },
    price: 99,
    options: [{ en: 'Your photo', fr: 'Votre photo', da: 'Dit billede' }],
    addons: ['glow', 'nfc', 'giftbox'],
    images: [
      { src: `${IMG}/keychain/IMG_4973.jpg`, alt: 'Polaroid-style 3D printed photo keychain showing a black-and-white photo of a dog' },
      { src: `${IMG}/keychain/PHOTO-2025-09-21-11-54-36.jpg`, alt: '3D printed keychain cut to the outline of a dog, made from a photo' },
    ],
    available: true,
  },
  {
    id: 'photo-magnet',
    category: 'photo-gifts',
    name: { en: 'Photo fridge magnet', fr: 'Magnet photo', da: 'Køleskabsmagnet med billede' },
    shortDescription: {
      en: 'Your photo as a fridge magnet. Order one, or a set of three.',
      fr: 'Votre photo en magnet pour le frigo. À l’unité ou par lot de trois.',
      da: 'Dit billede som køleskabsmagnet. Bestil én, eller et sæt med tre.',
    },
    price: 89,
    bundle: { quantity: 3, price: 229 },
    options: [{ en: 'Your photo(s)', fr: 'Votre ou vos photos', da: 'Dit/dine billede(r)' }],
    addons: ['glow', 'nfc'],
    images: [
      {
        src: `${IMG}/fridge_magnets/face.jpg`,
        alt: 'Black-and-white 3D printed photo magnet of a smiling person with curly hair and glasses, cut to their outline, on a steel fridge door',
        altDa: 'Sort-hvid 3D-printet fotomagnet af en smilende person med krøllet hår og briller, skåret efter omridset, på en køleskabsdør i stål',
      },
    ],
    available: true,
  },
  {
    id: 'photo-bookmark',
    category: 'photo-gifts',
    name: { en: 'Photo bookmark', fr: 'Marque-page photo', da: 'Bogmærke med billede' },
    shortDescription: {
      en: 'A bookmark made from your photo, with optional text.',
      fr: 'Un marque-page à partir de votre photo, avec un texte si vous le souhaitez.',
      da: 'Et bogmærke med dit billede og eventuelt en kort tekst.',
    },
    price: 89,
    options: [
      { en: 'Your photo', fr: 'Votre photo', da: 'Dit billede' },
      { en: 'Optional text', fr: 'Texte au choix', da: 'Valgfri tekst' },
    ],
    addons: ['glow', 'giftbox'],
    images: [
      { src: `${IMG}/bookmarks/shameek.jpg`, alt: 'Black-and-white 3D printed photo bookmark of a person in a suit, tucked into a book of Rumi poems' },
      { src: `${IMG}/bookmarks/shameek2.jpg`, alt: 'Black-and-white 3D printed photo bookmark of a person in a suit, lying in an open poetry book' },
      { src: `${IMG}/bookmarks/Cat_Sticker_Bookmark.jpeg`, alt: '3D printed bookmark of a cat wearing sunglasses, in green and black' },
      { src: `${IMG}/bookmarks/IMG_5479.jpg`, alt: '3D printed photo bookmark lying in an open book' },
      { src: `${IMG}/bookmarks/IMG_5480.jpg`, alt: '3D printed photo bookmark standing in a book of Rumi poems' },
    ],
    available: true,
  },
  {
    id: 'glow-panel',
    category: 'photo-gifts',
    name: { en: 'Glow photo panel (~15×15 cm)', fr: 'Panneau photo phosphorescent (env. 15×15 cm)', da: 'Selvlysende fotoplade (ca. 15×15 cm)' },
    shortDescription: {
      en: 'Your photo on a panel that glows in the dark, on a stand or a wall hook.',
      fr: 'Votre photo sur un panneau qui brille dans le noir, sur pied ou à accrocher au mur.',
      da: 'Dit billede på en plade, der lyser i mørket – på fod eller til ophæng på væggen.',
    },
    price: 199,
    options: [
      { en: 'Your photo', fr: 'Votre photo', da: 'Dit billede' },
      { en: 'Stand or wall hook', fr: 'Pied ou crochet mural', da: 'Fod eller vægophæng' },
    ],
    addons: ['giftbox'],
    images: [
      {
        src: `${IMG}/3d_photo/glow-panel-dark.jpg`,
        alt: 'Glow photo panel shining green in the dark, showing a person in profile wearing headphones',
        altDa: 'Selvlysende fotoplade, der lyser grønt i mørket og viser en person i profil med hovedtelefoner',
      },
      {
        src: `${IMG}/3d_photo/glow-panel-light.jpg`,
        alt: 'The same photo panel in daylight: a black-and-white portrait in relief inside a thin tan frame',
        altDa: 'Den samme fotoplade i dagslys: et sort-hvidt portræt i relief i en tynd, lysebrun ramme',
      },
    ],
    available: true,
  },
  {
    id: 'photo-cube',
    category: 'photo-gifts',
    name: { en: 'Photo cube lightbox (5 photos, 10×10 cm)', fr: 'Cube photo lumineux (5 photos, 10×10 cm)', da: 'Fototerning med lys (5 billeder, 10×10 cm)' },
    shortDescription: {
      en: 'A lit cube with five of your photos that appear when the light is on.',
      fr: 'Un cube lumineux avec cinq de vos photos, qui apparaissent quand la lumière s’allume.',
      da: 'En lysende terning med fem af dine billeder, der kommer frem, når lyset tændes.',
    },
    price: 349,
    options: [{ en: '5 photos (monochrome, revealed in light)', fr: '5 photos (noir et blanc, révélées par la lumière)', da: '5 billeder (sort-hvide, kommer frem i lyset)' }],
    addons: ['giftbox'],
    images: [
      {
        src: `${IMG}/photo_cube/photo-cube.jpg`,
        alt: 'Lit photo cube lightbox with a light frame on a wooden table, showing photos of smiling friends on every side',
        altDa: 'Tændt fototerning med lys ramme på et træbord, med billeder af smilende venner på alle sider',
      },
      {
        src: `${IMG}/photo_cube/photo-cube-front.jpg`,
        alt: 'Front of the glowing photo cube: a selfie of two friends in front of a historic palace',
        altDa: 'Forsiden af den lysende fototerning: en selfie af to veninder foran et historisk palads',
      },
      {
        src: `${IMG}/photo_cube/photo-cube-corner.jpg`,
        alt: 'The photo cube seen from a corner in the dark, with a different glowing photo on each side',
        altDa: 'Fototerningen set fra et hjørne i mørket, med et nyt lysende billede på hver side',
      },
      {
        src: `${IMG}/photo_cube/photo-cube-side.jpg`,
        alt: 'Another side of the glowing photo cube: two friends in sunglasses at a festival',
        altDa: 'En anden side af den lysende fototerning: to venner med solbriller på en festival',
      },
    ],
    available: true,
  },

  // Places
  {
    id: 'map-single',
    category: 'places',
    name: { en: '3D map, 15×15 cm, single colour', fr: 'Carte 3D, 15×15 cm, une couleur', da: '3D-kort, 15×15 cm, én farve' },
    shortDescription: {
      en: 'Any city or place on Earth as a 3D map in one colour.',
      fr: 'N’importe quelle ville ou lieu sur Terre en carte 3D d’une seule couleur.',
      da: 'Enhver by eller ethvert sted på jorden som 3D-kort i én farve.',
    },
    price: 249,
    options: [
      { en: 'Any location', fr: 'Lieu au choix', da: 'Valgfrit sted' },
      { en: 'Colour from stock', fr: 'Couleur en stock', da: 'Farve fra lager' },
    ],
    addons: ['giftbox'],
    images: [{ src: `${IMG}/maps_cityscapes/IMG_4173.JPG`, alt: 'Single-colour white 3D printed relief map of a city centre' }],
    available: true,
  },
  {
    id: 'map-multi',
    category: 'places',
    name: { en: '3D map, 15×15 cm, multicolour', fr: 'Carte 3D, 15×15 cm, multicolore', da: '3D-kort, 15×15 cm, flere farver' },
    shortDescription: {
      en: 'Any city or place on Earth as a 3D map, with parks, water and streets in colour.',
      fr: 'N’importe quelle ville ou lieu sur Terre en carte 3D, avec parcs, eau et rues en couleur.',
      da: 'Enhver by eller ethvert sted på jorden som 3D-kort med parker, vand og gader i farver.',
    },
    price: 299,
    options: [{ en: 'Any location', fr: 'Lieu au choix', da: 'Valgfrit sted' }],
    addons: ['giftbox'],
    images: [
      {
        src: `${IMG}/maps_cityscapes/1_Lux_Ville.jpg`,
        alt: 'Multicolour 3D printed map of Luxembourg City with green parks and blue river, in a wooden frame',
        altDa: '3D-kort over Luxembourg by i flere farver – 3D-printet af tattva-3d i Aalborg',
      },
      { src: `${IMG}/maps_cityscapes/trieste.jpg`, alt: 'Multicolour 3D printed map of Trieste with the blue sea and city streets, in a dark frame' },
      { src: `${IMG}/maps_cityscapes/spilimbergo.jpg`, alt: 'Multicolour 3D printed map of Spilimbergo with green areas and streets, in a dark frame' },
    ],
    available: true,
  },

  // Lights
  {
    id: 'mini-lamp',
    category: 'lights',
    name: { en: 'Mini lamp', fr: 'Mini-lampe', da: 'Minilampe' },
    shortDescription: {
      en: 'A small decorative lamp in the design and colour you choose.',
      fr: 'Une petite lampe décorative, dans le modèle et la couleur de votre choix.',
      da: 'En lille dekorativ lampe i det design og den farve, du vælger.',
    },
    price: 99,
    options: [
      { en: 'Design', fr: 'Modèle', da: 'Design' },
      { en: 'Colour from stock', fr: 'Couleur en stock', da: 'Farve fra lager' },
    ],
    addons: ['giftbox'],
    images: [
      { src: `${IMG}/lamps/mini-lamps.jpg`, alt: 'Four lit 3D printed mini lamps in yellow, gold and blue' },
      { src: `${IMG}/lamps/mini-lamp_Circular.jpg`, alt: 'Round yellow 3D printed mini lamp glowing on a small tripod stand' },
    ],
    available: true,
  },
  {
    id: 'lamp',
    category: 'lights',
    name: { en: 'Lamp', fr: 'Lampe', da: 'Lampe' },
    shortDescription: {
      en: 'A table lamp in the design and colour you choose.',
      fr: 'Une lampe de table, dans le modèle et la couleur de votre choix.',
      da: 'En bordlampe i det design og den farve, du vælger.',
    },
    price: 199,
    options: [
      { en: 'Design', fr: 'Modèle', da: 'Design' },
      { en: 'Colour from stock', fr: 'Couleur en stock', da: 'Farve fra lager' },
    ],
    addons: ['giftbox'],
    images: [
      { src: `${IMG}/lamps/1_lamp.jpg`, alt: 'Lit white 3D printed table lamp with a diamond-pattern shade' },
      { src: `${IMG}/lamps/led_lamp.jpg`, alt: 'Lit white pleated 3D printed lamp on a wooden base' },
      { src: `${IMG}/lamps/led_lamp2.jpg`, alt: 'Three 3D printed table lamps: white pleated, white diamond-pattern and blue pleated' },
    ],
    available: true,
  },
  {
    id: 'logo-lightbox',
    category: 'lights',
    name: { en: 'Text / logo lightbox', fr: 'Boîte lumineuse texte / logo', da: 'Lysboks med tekst eller logo' },
    shortDescription: {
      en: 'Your text or logo in a lightbox that glows on a desk or shelf.',
      fr: 'Votre texte ou votre logo dans une boîte lumineuse, sur un bureau ou une étagère.',
      da: 'Din tekst eller dit logo i en lysboks, der lyser på skrivebordet eller hylden.',
    },
    price: 249,
    options: [{ en: 'Your text or logo', fr: 'Votre texte ou votre logo', da: 'Din tekst eller dit logo' }],
    addons: [],
    images: [
      { src: `${IMG}/electronics/lightbox.jpg`, alt: 'Low Key logo lightbox glowing green in the dark' },
      { src: `${IMG}/lightbox/low_key/Image_1.jpg`, alt: 'Low Key logo lightbox glowing green on a dark shelf' },
      { src: `${IMG}/lightbox/low_key/Image_3.jpg`, alt: 'Low Key logo lightbox glowing green on a white shelf' },
      { src: `${IMG}/lightbox/beyond_music/BM_1.jpg`, alt: 'Black cube lightbox with the Beyond Music logo lit up, next to a plant' },
      { src: `${IMG}/lightbox/beyond_music/BM_3.jpg`, alt: 'Black cube lightbox with the Beyond Music logo glowing among candles' },
    ],
    available: true,
  },

  // Custom & business (no fixed price; used by the order form and the /custom page).
  // Examples: owner's own branded work only — no downloaded models.
  {
    id: 'custom',
    category: null,
    name: { en: 'Custom request / business order — quote', fr: 'Demande sur mesure / commande professionnelle — devis', da: 'Specialopgave / erhvervsordre – tilbud' },
    shortDescription: {
      en: 'Branded keychains, logo lightboxes, large maps, workshops or anything else: ask for a quote.',
      fr: 'Porte-clés à votre marque, boîtes lumineuses avec logo, grandes cartes, ateliers ou autre chose : demandez un devis.',
      da: 'Nøgleringe med logo, lysbokse med logo, store 3D-kort, workshops eller noget helt andet: få et tilbud.',
    },
    price: null,
    options: [],
    addons: [],
    images: [
      { src: `${IMG}/lightbox/beyond_music/BM_2.jpg`, alt: 'Black cube lightbox with the Beyond Music logo on a desk' },
      { src: `${IMG}/lightbox/low_key/Image_2.jpg`, alt: 'Low Key logo lightbox glowing green in a warmly lit room' },
      { src: `${IMG}/electronics/lightbox.jpg`, alt: 'Low Key logo lightbox glowing green in the dark' },
      { src: `${IMG}/lightbox/low_key/Image_4.jpg`, alt: 'Low Key logo lightbox on a white shelf next to a plant' },
      { src: `${IMG}/fridge_magnets/IMG_4137.jpg`, alt: '3D printed Warriors logo fridge magnet in brown, red and black' },
      { src: `${IMG}/fridge_magnets/IMG_4140.jpg`, alt: 'Round 3D printed Beyond Music logo fridge magnet' },
    ],
    available: true,
  },
];

/** Things designed and printed to order, shown without a price ("Custom projects" in the catalog) */
export interface CustomProject {
  id: string;
  name: L;
  text: L;
  images: ProductImage[];
}

const CUSTOM = '~/assets/images/Gallery/custom';

export const customProjects: CustomProject[] = [
  {
    id: 'vent-adapter',
    name: { en: 'Window vent adapters', fr: 'Adaptateurs de ventilation', da: 'Adaptere til vinduesventil' },
    text: {
      en: 'Replacement adapters for a window vent, designed from measurements of the old ones.',
      fr: 'Des adaptateurs de rechange pour une ventilation de fenêtre, conçus à partir des mesures des anciens.',
      da: 'Nye adaptere til en vinduesventil, designet ud fra mål af de gamle.',
    },
    images: [
      {
        src: `${CUSTOM}/vent-adapter.jpg`,
        alt: 'Two white 3D printed window vent adapters with matching clip rings, on a black background',
        altDa: 'To hvide 3D-printede adaptere til en vinduesventil med tilhørende ringe, på sort baggrund',
      },
    ],
  },
  {
    id: 'pi-nas-case',
    name: { en: 'Home server case', fr: 'Boîtier de serveur maison', da: 'Kabinet til hjemmeserver' },
    text: {
      en: 'A ventilated case with a fan for a Raspberry Pi home server, designed around the boards.',
      fr: 'Un boîtier ventilé, avec ventilateur, pour un serveur maison Raspberry Pi, conçu autour des cartes.',
      da: 'Et ventileret kabinet med blæser til en Raspberry Pi-hjemmeserver, designet omkring printpladerne.',
    },
    images: [
      {
        src: `${CUSTOM}/pi-nas-case.jpg`,
        alt: 'Olive green 3D printed tower case for a Raspberry Pi home server, with a fan on top and blue lights through the slots',
        altDa: 'Olivengrønt 3D-printet tårnkabinet til en Raspberry Pi-hjemmeserver med blæser og blå lys gennem sprækkerne',
      },
      {
        src: `${CUSTOM}/pi-nas-case-2.jpg`,
        alt: 'The server case seen from above, with its fan grille and ventilation slots',
        altDa: 'Kabinettet set ovenfra med blæsergitter og ventilationsåbninger',
      },
    ],
  },
  {
    id: 'phone-dock',
    name: { en: 'Desk organiser with charger', fr: 'Organiseur de bureau avec chargeur', da: 'Skrivebordsorganizer med lader' },
    text: {
      en: 'A desk tray with a wireless charger built in, for pens, notes and your phone.',
      fr: 'Un vide-poche de bureau avec chargeur sans fil intégré, pour stylos, notes et téléphone.',
      da: 'En bakke til skrivebordet med indbygget trådløs lader, til penne, noter og din telefon.',
    },
    images: [
      {
        src: `${CUSTOM}/phone-dock.jpg`,
        alt: 'Brown 3D printed desk organiser holding a notebook, pen and earbuds, with a phone charging in front showing the time',
        altDa: 'Brun 3D-printet skrivebordsorganizer med notesbog, pen og høretelefoner og en telefon, der lader og viser klokken',
      },
      {
        src: `${CUSTOM}/phone-dock-2.jpg`,
        alt: 'Dark blue version of the desk organiser with a phone showing a large clock',
        altDa: 'Mørkeblå udgave af organizeren med en telefon, der viser et stort ur',
      },
    ],
  },
  {
    id: 'mouse-shell',
    name: { en: 'Computer mouse shell', fr: 'Coque de souris', da: 'Skal til computermus' },
    text: {
      en: 'A new shell for a wireless mouse, designed around its original electronics.',
      fr: 'Une nouvelle coque pour une souris sans fil, conçue autour de son électronique d’origine.',
      da: 'En ny skal til en trådløs mus, designet omkring dens originale elektronik.',
    },
    images: [
      {
        src: `${CUSTOM}/mouse-shell.jpg`,
        alt: 'Shiny blue 3D printed wireless mouse with an open, lattice-style shell',
        altDa: 'Skinnende blå 3D-printet trådløs mus med en åben, gitteragtig skal',
      },
      {
        src: `${CUSTOM}/mouse-shell-2.jpg`,
        alt: 'The mouse opened up, showing the printed base and the original circuit board',
        altDa: 'Musen åbnet, med den printede bund og det originale printkort',
      },
    ],
  },
  {
    id: 'earrings',
    name: { en: 'Earrings from a sketch', fr: 'Boucles d’oreilles d’après un croquis', da: 'Øreringe ud fra en skitse' },
    text: {
      en: 'A hand-drawn symbol turned into a pair of light earrings, in gold or white.',
      fr: 'Un symbole dessiné à la main, devenu une paire de boucles d’oreilles légères, en doré ou en blanc.',
      da: 'Et håndtegnet symbol, der er blevet til et par lette øreringe i guld eller hvid.',
    },
    images: [
      {
        src: `${CUSTOM}/earrings.jpg`,
        alt: 'Two pairs of 3D printed earrings, one gold and one white, in a circle-and-line design',
        altDa: 'To par 3D-printede øreringe, et i guld og et i hvid, med et design af cirkler og streger',
      },
      {
        src: `${CUSTOM}/earrings-sketch.jpg`,
        alt: 'The original pen sketch of the earring design on paper',
        altDa: 'Den oprindelige kuglepenstegning af øreringene på papir',
      },
    ],
  },
  {
    id: 'clock',
    name: { en: 'Wall clock', fr: 'Horloge murale', da: 'Vægur' },
    text: {
      en: 'A wall clock with a swirling gold face.',
      fr: 'Une horloge murale au cadran doré en spirale.',
      da: 'Et vægur med en snoet, gylden urskive.',
    },
    images: [
      {
        src: `${CUSTOM}/clock.jpg`,
        alt: 'Round gold 3D printed clock with a swirling spiral face and black hands, on a shelf',
        altDa: 'Rundt, gyldent 3D-printet ur med en snoet spiral og sorte visere på en hylde',
      },
    ],
  },
];

/** Short "make it yours" badge for a product card, taken from what the customer chooses */
export const personaliseBadge = (product: Product, lang: Lang = 'en'): string | undefined => {
  const first = product.options[0]?.en.toLowerCase() ?? '';
  const badges: [RegExp, L][] = [
    [/photo/, { en: 'Your photo', fr: 'Votre photo', da: 'Dit billede' }],
    [/location|place/, { en: 'Your place', fr: 'Votre lieu', da: 'Dit sted' }],
    [/logo/, { en: 'Your logo', fr: 'Votre logo', da: 'Dit logo' }],
    [/text/, { en: 'Your text', fr: 'Votre texte', da: 'Din tekst' }],
    [/design|colour/, { en: 'Your choice', fr: 'À votre choix', da: 'Dit valg' }],
  ];
  return badges.find(([re]) => re.test(first))?.[1][lang];
};

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const getAddon = (id: AddonId) => addons.find((a) => a.id === id);
export const getCategory = (id: CategoryId) => categories.find((c) => c.id === id);
export const productsInCategory = (id: CategoryId) => products.filter((p) => p.category === id && p.available);

/** Products that have their own page in the catalog (everything except the custom quote entry) */
export const catalogProducts = () => products.filter((p) => p.category !== null && p.available);

// ---- Language-aware formatting -------------------------------------------------------------

/** "99 kr" in English, "99 DKK" in French, "99 kr." in Danish */
export const formatPrice = (price: number, lang: Lang = 'en') =>
  lang === 'da' ? `${price} kr.` : lang === 'fr' ? `${price} DKK` : `${price} kr`;
/**
 * Danish kroner are pegged to the euro (central rate 7.46038), so a fixed rate stays accurate.
 * EUR prices are only shown as a rounded guide; orders, the form and structured data stay in DKK.
 */
export const EUR_RATE = 7.46;
/** "≈ €47" in English, "env. 47 €" in French, "ca. 47 €" in Danish */
export const formatEur = (price: number, lang: Lang = 'en') => {
  const eur = Math.max(1, Math.round(price / EUR_RATE));
  return lang === 'da' ? `ca. ${eur} €` : lang === 'fr' ? `env. ${eur} €` : `≈ €${eur}`;
};
/** Shown price: "349 kr · ≈ €47" / "349 kr. · ca. 47 €" */
export const formatPriceBoth = (price: number, lang: Lang = 'en') => `${formatPrice(price, lang)} · ${formatEur(price, lang)}`;
/** "from 49 kr · ≈ €7" / "fra 49 kr. · ca. 7 €" */
const FROM: L = { en: 'from', fr: 'à partir de', da: 'fra' };
export const fromPrice = (price: number, lang: Lang = 'en') => `${FROM[lang]} ${formatPriceBoth(price, lang)}`;
export const priceOnQuote: L = { en: 'Price on quote', fr: 'Prix sur devis', da: 'Pris efter tilbud' };
export const priceLabel = (product: Product, lang: Lang = 'en') =>
  product.price === null ? priceOnQuote[lang] : formatPriceBoth(product.price, lang);
const SET_OF: L = { en: 'set of', fr: 'lot de', da: 'sæt med' };
/** "set of 3: 229 kr · ≈ €31" / "lot de 3 : 229 DKK · env. 31 €" / "sæt med 3: 229 kr. · ca. 31 €" */
export const priceNote = (product: Product, lang: Lang = 'en') =>
  product.bundle
    ? `${SET_OF[lang]} ${product.bundle.quantity}${lang === 'fr' ? ' :' : ':'} ${formatPriceBoth(product.bundle.price, lang)}`
    : undefined;
export const lowestPrice = (id: CategoryId) =>
  Math.min(...productsInCategory(id).flatMap((p) => (p.price === null ? [] : [p.price])));

export const imageAlt = (img: ProductImage, lang: Lang, name: L) =>
  lang === 'da'
    ? (img.altDa ?? `${name.da} – 3D-printet af tattva-3d i Aalborg`)
    : lang === 'fr'
      ? `${name.fr} – imprimé en 3D par tattva-3d à Aalborg`
      : img.alt;

export const needsPhoto = (product: Product) => product.options.some((o) => /photo/i.test(o.en));

// ---- Paths (same slugs in every language; French lives under /fr, Danish under /da) ------

export const langPrefix = (lang: Lang) => (lang === 'en' ? '' : `/${lang}`);
export const categoryPath = (id: CategoryId, lang: Lang = 'en') => withTrailingSlash(`${langPrefix(lang)}/catalog/${id}`);
export const productPath = (product: Product, lang: Lang = 'en') =>
  withTrailingSlash(
    product.category ? `${langPrefix(lang)}/catalog/${product.category}/${product.id}` : `${langPrefix(lang)}/custom`
  );
export const orderPath = (product: Product, lang: Lang = 'en') =>
  withTrailingSlash(`${langPrefix(lang)}/order?product=${product.id}`);

/**
 * Order form estimate in DKK: product price × quantity (using the bundle price for full
 * bundles) plus each chosen add-on per item. Returns null for products priced on quote.
 */
export const estimate = (product: Product, quantity: number, addonIds: string[]): number | null => {
  if (product.price === null) return null;
  const q = Math.max(1, Math.floor(quantity) || 1);
  const base = product.bundle
    ? Math.floor(q / product.bundle.quantity) * product.bundle.price + (q % product.bundle.quantity) * product.price
    : q * product.price;
  const extras = addons
    .filter((a) => addonIds.includes(a.id) && product.addons.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0);
  return base + extras * q;
};
