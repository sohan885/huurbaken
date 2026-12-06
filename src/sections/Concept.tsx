import { useI18n } from '../i18n/LanguageContext';
import { Symbol } from '../components/Brand';
import WindImage from '../components/WindImage';
import { asset } from '../lib/images';

/**
 * The reference's "The concept" panel: tiny label, a centred caps statement,
 * quiet copy and the emblem, framed by flowering plants moving in the wind.
 * First panel of the horizontal passage.
 */
export default function Concept() {
  const { t } = useI18n();
  return (
    <section className="hpanel concept" data-header="dark" aria-labelledby="concept-title">
      <WindImage className="concept__plant concept__plant--tl" src={asset('images/stock-foliage-bush.webp')} width={1800} height={842} anchor={[0.5, 0]} amp={0.014} />
      <WindImage className="concept__plant concept__plant--br" src={asset('images/stock-foliage-lilac.webp')} width={1400} height={684} anchor={[1, 0.6]} amp={0.012} />
      <div className="concept__inner">
        <h2 id="concept-title" className="caps-statement caps-statement--dark concept__statement">{t.concept.statement}</h2>
        <p className="concept__body">{t.concept.body}</p>
        <Symbol className="concept__mark" />
      </div>
    </section>
  );
}
