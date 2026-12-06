/**
 * The reference's rising dome. A circle a little wider than the screen rises
 * from below, carrying the curved caps on its rim and the emblem row inside it.
 * It settles as a dome with its crown near the top of the screen (the
 * reference's resting frame), then the page carries it straight on upwards: the
 * next section, in the same colour, continues below it without a pause.
 */
/**
 * Diameter of the dome. Its crown settles 7% below the top of the screen; the
 * circle must be large enough that its foot covers both bottom corners there,
 * or the photograph shows in two slivers as the next section arrives (tall
 * tablets). R ≥ 0.465·vh + vw²/(7.44·vh) solves exactly that; it never goes
 * below the reference's 108vw on wide screens.
 */
function fitArcs() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const r = Math.max(vw * 0.54, 0.465 * vh + (vw * vw) / (7.44 * vh)) * 1.04;
  document.querySelectorAll<HTMLElement>('.arc').forEach((a) => a.style.setProperty('--arc-d', `${Math.round(r * 2)}px`));
}
let fitting = false;
function watchArcs() {
  fitArcs();
  if (fitting) return;
  fitting = true;
  window.addEventListener('resize', fitArcs);
}

export function addArc(tl: GSAPTimeline, scope: string, at: number, duration: number) {
  watchArcs();
  const lift = () => -window.innerHeight * 0.93; // crown ends at 7% from the top
  tl.fromTo(
    `${scope} .arc`,
    { y: 0, scale: 0.58, transformOrigin: '50% 0%' },
    { y: lift, scale: 1, duration, ease: 'none' },
    at,
  ).fromTo(
    `${scope} .arc__inner`,
    { y: 0, opacity: 0 },
    { y: lift, opacity: 1, duration, ease: 'none' },
    at,
  );
}
