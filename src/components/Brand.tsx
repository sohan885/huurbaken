import raw from '../logo-source.svg?raw';

// The supplied vector wordmark, used at its native viewBox (357 × 76).
// Only the fill is swapped to currentColor so it can sit on forest or ivory.
const inner = raw
  .replace(/^[\s\S]*?<svg[^>]*>/, '')
  .replace(/<\/svg>\s*$/, '')
  .replace(/<title>[\s\S]*?<\/title>/, '')
  .replace('fill="#173D35"', 'fill="currentColor"');

export function Wordmark({ className, label }: { className?: string; label?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 357 76"
      xmlns="http://www.w3.org/2000/svg"
      focusable="false"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  );
}

/** The structural H with opening and beacon rays — the supplied symbol paths. */
export function Symbol({ className, rays = true }: { className?: string; rays?: boolean }) {
  return (
    <svg className={className} viewBox="6 0 69 66" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <g fill="currentColor">
        <path d="M8 20h12v20h24V12h12v52H44V52H20v12H8z" />
        {rays && <path className="symbol-rays" d="M44 0h12v5H44zM62 9l8-5 3 5-8 5z" />}
      </g>
    </svg>
  );
}
