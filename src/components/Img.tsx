import type { CSSProperties } from 'react';
import { IMAGES, type ImageKey } from '../lib/images';
import { useI18n } from '../i18n/LanguageContext';

type Props = {
  name: ImageKey;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** load without waiting for the viewport (for images that animate in as they arrive) */
  eager?: boolean;
  position?: string;
  decorative?: boolean;
  style?: CSSProperties;
};

/** Responsive local image with explicit dimensions and translated alt text. */
export default function Img({ name, sizes, className, priority, eager, position, decorative, style }: Props) {
  const { t } = useI18n();
  const def = IMAGES[name];
  return (
    <img
      className={className}
      src={def.src}
      srcSet={def.srcSet}
      sizes={sizes}
      width={def.width}
      height={def.height}
      alt={decorative ? '' : t.images[name]}
      loading={priority || eager ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      // React 18 passes unknown lowercase attributes through to the DOM.
      {...{ fetchpriority: priority ? 'high' : 'auto' }}
      style={{ objectPosition: position ?? def.position, ...style }}
      draggable={false}
    />
  );
}
