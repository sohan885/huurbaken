const B = import.meta.env.BASE_URL;

// Local image registry built from asset-manifest.json.
// All photographs are synthetic concept images (see footer disclosure).

export type ImageKey =
  | 'courtyardDay'
  | 'courtyardDusk'
  | 'neighbourhood'
  | 'interior'
  | 'material'
  | 'conversation'
  | 'aerial'
  | 'courtyardLife'
  | 'interiorCrop'
  | 'facadeCrop'
  | 'streetCrop';

type ImageDef = {
  width: number;
  height: number;
  src: string; // fallback src
  srcSet: string;
  position: string; // suggested object-position from the manifest
};

const scene = (id: string, pos: [number, number]): ImageDef => ({
  width: 1672,
  height: 941,
  src: `${B}images/${id}-medium.webp`,
  srcSet: `${B}images/${id}-small.webp 640w, ${B}images/${id}-medium.webp 1100w, ${B}images/${id}-full.webp 1672w`,
  position: `${pos[0]}% ${pos[1]}%`,
});

const crop = (id: string): ImageDef => ({
  width: 706,
  height: 941,
  src: `${B}images/${id}.webp`,
  srcSet: `${B}images/${id}.webp 706w`,
  position: '50% 50%',
});

export const IMAGES: Record<ImageKey, ImageDef> = {
  courtyardDay: scene('01-courtyard-day', [53, 49]),
  courtyardDusk: scene('02-courtyard-dusk', [53, 49]), // identical crop to day: matched pair
  neighbourhood: scene('03-neighbourhood', [67, 50]),
  interior: scene('04-interior', [72, 55]),
  material: {
    width: 1086,
    height: 1448,
    src: `${B}images/05-material-detail-small.webp`,
    srcSet: `${B}images/05-material-detail-small.webp 640w, ${B}images/05-material-detail-full.webp 1086w`,
    position: '56% 55%',
  },
  conversation: scene('06-owner-conversation', [66, 50]),
  aerial: scene('07-neighbourhood-aerial', [53, 55]),
  courtyardLife: scene('08-courtyard-life', [60, 56]),
  interiorCrop: crop('09-interior-portrait-crop'),
  facadeCrop: crop('10-facade-portrait-crop'),
  streetCrop: crop('11-street-portrait-crop'),
};

/** Public asset path that also works under the artifact's relative base. */
export function asset(path: string) {
  return `${B}${path}`;
}
