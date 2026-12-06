import { Symbol } from './Brand';

/**
 * The reference's rising disc. It starts as a circle narrower than the screen
 * just below the fold, rises and grows until it covers everything. The line of
 * caps sits on its rim, so the words travel up with it and spread apart as the
 * circle grows. The emblem row is a separate layer that settles in once the
 * disc has covered the screen.
 */
type Props = { text: string; tone: 'sage' | 'ivory'; id: string; left: string; right: string; label: string };

export default function Arc({ text, tone, id, left, right, label }: Props) {
  return (
    <>
      <div className={`arc arc--${tone}`} aria-hidden="true">
        <svg viewBox="0 0 1000 1000" className="arc__svg">
          <defs>
            <path id={id} d="M 75,500 A 425,425 0 1,1 925,500 A 425,425 0 1,1 75,500" />
          </defs>
          <circle cx="500" cy="500" r="500" className="arc__disc" />
          <text className="arc__text">
            <textPath href={`#${id}`} startOffset="25%" textAnchor="middle">
              {text}
            </textPath>
          </text>
        </svg>
      </div>
      <div className={`arc__inner arc__inner--${tone}`} aria-hidden="true">
        <div className="arc__row">
          <span>{left}</span>
          <Symbol className="arc__mark" />
          <span>{right}</span>
        </div>
        <span className="arc__line" />
        <p className="arc__label">{label}</p>
      </div>
    </>
  );
}
