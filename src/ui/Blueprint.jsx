/* Shared drafting-blueprint structural primitives inspired by titon.dev */

export const CrosshairIcon = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    className={`bp-crosshair ${className}`}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 17 17"
  >
    <circle cx="8.5" cy="8.5" r="4" />
    <path d="M8.5 0v17M0 8.5h17" />
  </svg>
);

export const BlueprintDivider = () => (
  <div className="bp-divider" aria-hidden="true">
    <CrosshairIcon className="bp-crosshair-left" />
    <CrosshairIcon className="bp-crosshair-right" />
  </div>
);

export const BlueprintBand = ({ label, patternId }) => (
  <>
    <BlueprintDivider />
    <div className="bp-band" aria-hidden="true">
      <svg className="bp-band-hatch" width="100%" height="100%">
        <defs>
          <pattern
            id={patternId}
            width="14"
            height="14"
            patternTransform="rotate(-30)"
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="14"
              stroke="currentColor"
              strokeDasharray="4 3"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
      <div className="bp-band-measure">
        <span className="bp-measure-cap" />
        <svg className="bp-measure-arrow" viewBox="0 0 8 8" fill="currentColor">
          <path d="M0 4 8 0v8z" />
        </svg>
        <span className="bp-measure-line" />
        <span className="bp-measure-tag">{label}</span>
        <span className="bp-measure-line" />
        <svg className="bp-measure-arrow flip" viewBox="0 0 8 8" fill="currentColor">
          <path d="M0 4 8 0v8z" />
        </svg>
        <span className="bp-measure-cap" />
      </div>
    </div>
    <BlueprintDivider />
  </>
);

/**
 * Pure static SVG aerospace/orbital drafting artwork for the Hero,
 * echoing titon.dev's hatched orbital horizon, ringed planet, stars, and ascent rocket.
 */
export const HeroOrbitalArt = () => (
  <svg
    aria-hidden="true"
    className="hero-orbital-svg"
    fill="none"
    preserveAspectRatio="xMidYMax slice"
    stroke="currentColor"
    viewBox="0 0 1344 700"
  >
    <defs>
      <pattern id="bp-hatch-yellow" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="0" y2="6" stroke="var(--yellow)" strokeWidth="1" />
      </pattern>
      <pattern id="bp-hatch-teal" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="0" y2="6" stroke="var(--teal)" strokeWidth="1" />
      </pattern>
      <pattern id="bp-hatch-moon" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="0" y2="6" stroke="var(--moon)" strokeWidth="1" />
      </pattern>
      <pattern id="bp-hatch-shade" width="5" height="5" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="0" y2="5" stroke="var(--moon)" strokeWidth="1" />
      </pattern>
      <pattern id="bp-hatch-planet" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="0" y2="6" stroke="var(--moon)" strokeWidth="1" />
      </pattern>
      <pattern id="bp-hatch-moonlet" width="5" height="5" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="0" y2="5" stroke="var(--proto)" strokeWidth="1" />
      </pattern>
      <radialGradient id="bp-horizon-glow">
        <stop offset="90%" stopColor="var(--tangerine)" stopOpacity="0.18" />
        <stop offset="100%" stopColor="var(--tangerine)" stopOpacity="0" />
      </radialGradient>
      <clipPath id="bp-planet-body">
        <circle cx="155" cy="135" r="58" />
      </clipPath>
      <clipPath id="bp-planet-front">
        <rect x="-19" y="135" width="348" height="116" />
      </clipPath>
      <clipPath id="bp-moonlet-clip">
        <circle cx="1268" cy="480" r="42" />
      </clipPath>
      <mask id="bp-moonlet-mask">
        <rect width="1344" height="700" fill="white" />
        <circle cx="1252" cy="466" r="42" fill="black" />
      </mask>
    </defs>

    {/* Ambient field stars & reticles */}
    <g opacity="0.45" fill="currentColor" stroke="none">
      <circle cx="83" cy="100.3" r="0.9" />
      <circle cx="118.2" cy="509.6" r="1.5" />
      <circle cx="203.7" cy="197.5" r="1.4" />
      <circle cx="234.9" cy="284.4" r="1.2" />
      <circle cx="329.5" cy="348.7" r="1.2" />
      <circle cx="412.6" cy="106.5" r="1.4" />
      <circle cx="429.4" cy="242.9" r="1.5" />
      <circle cx="535.6" cy="181.5" r="1.3" />
      <circle cx="590.5" cy="83.2" r="1.4" />
      <circle cx="682.7" cy="110.3" r="1.5" />
      <circle cx="712.8" cy="14.6" r="1.4" />
      <circle cx="734.3" cy="318.2" r="1.2" />
      <circle cx="895.6" cy="279.6" r="0.9" />
      <circle cx="915.2" cy="188.6" r="1.5" />
      <circle cx="949.7" cy="97" r="1.0" />
      <circle cx="1066.6" cy="423.8" r="1.4" />
      <circle cx="1085.4" cy="112.5" r="1.3" />
      <circle cx="1132.6" cy="263.4" r="0.9" />
      <circle cx="1216" cy="50.6" r="1.5" />
      <circle cx="1220.6" cy="112.9" r="1.6" />
      <circle cx="1284.8" cy="474.9" r="1.3" />
      <circle cx="1328.6" cy="88.5" r="1.2" />
      <path d="M234.8 383.1h10M239.8 378.1v10" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M751.4 494.7h10M756.4 489.7v10" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M836.3 177.8h10M841.3 172.8v10" fill="none" stroke="currentColor" strokeWidth="1" />
    </g>

    {/* Colored 4-point technical stars */}
    <g opacity="0.9" stroke="none">
      <path d="M300 101Q301.62 108.38 309 110Q301.62 111.62 300 119Q298.38 111.62 291 110Q298.38 108.38 300 101Z" fill="var(--yellow)" />
      <path d="M1040 292Q1041.44 298.56 1048 300Q1041.44 301.44 1040 308Q1038.56 301.44 1032 300Q1038.56 298.56 1040 292Z" fill="var(--proto)" />
      <path d="M1180 79Q1181.98 88.02 1191 90Q1181.98 91.98 1180 101Q1178.02 91.98 1169 90Q1178.02 88.02 1180 79Z" fill="var(--info)" />
      <path d="M90 413Q91.26 418.74 97 420Q91.26 421.26 90 427Q88.74 421.26 83 420Q88.74 418.74 90 413Z" fill="var(--success)" />
      <path d="M860 64Q861.08 68.92 866 70Q861.08 71.08 860 76Q858.92 71.08 854 70Q858.92 68.92 860 64Z" fill="var(--success)" />
      <path d="M640 35Q640.9 39.1 645 40Q640.9 40.9 640 45Q639.1 40.9 635 40Q639.1 39.1 640 35Z" fill="var(--tangerine)" />
      <path d="M1290 324Q1291.08 328.92 1296 330Q1291.08 331.08 1290 336Q1288.92 331.08 1284 330Q1288.92 328.92 1290 324Z" fill="var(--yellow)" />
      <path d="M420 415Q420.9 419.1 425 420Q420.9 420.9 420 425Q419.1 420.9 415 420Q419.1 419.1 420 415Z" fill="var(--teal)" />
    </g>

    {/* Trajectory pointer */}
    <path d="M980 210L1110 150" opacity="0.7" stroke="var(--yellow)" strokeDasharray="1 5" strokeLinecap="round" strokeWidth="2" />
    <circle cx="1112" cy="149" r="3" stroke="var(--yellow)" />

    {/* Sweeping concentric hatched planetary horizon arcs */}
    <circle cx="580" cy="1720" r="1320" fill="url(#bp-horizon-glow)" stroke="none" />
    <g opacity="0.6" strokeWidth="1">
      <circle cx="580" cy="1720" r="1240" stroke="var(--tangerine)" strokeDasharray="8 6" />
      <circle cx="580" cy="1720" r="1280" stroke="var(--teal)" strokeDasharray="1 6" />
    </g>
    <g>
      <path d="M-620 1720a1200 1200 0 1 0 2400 0a1200 1200 0 1 0 -2400 0ZM-586 1720a1166 1166 0 1 0 2332 0a1166 1166 0 1 0 -2332 0Z" fill="url(#bp-hatch-yellow)" fillOpacity="0.8" fillRule="evenodd" stroke="none" />
      <circle cx="580" cy="1720" r="1166" stroke="var(--yellow)" strokeWidth="1" />
    </g>
    <g>
      <path d="M-586 1720a1166 1166 0 1 0 2332 0a1166 1166 0 1 0 -2332 0ZM-558 1720a1138 1138 0 1 0 2276 0a1138 1138 0 1 0 -2276 0Z" fill="var(--tangerine)" fillOpacity="0.16" fillRule="evenodd" stroke="none" />
      <circle cx="580" cy="1720" r="1138" stroke="var(--tangerine)" strokeWidth="1" />
    </g>
    <g>
      <path d="M-558 1720a1138 1138 0 1 0 2276 0a1138 1138 0 1 0 -2276 0ZM-534 1720a1114 1114 0 1 0 2228 0a1114 1114 0 1 0 -2228 0Z" fill="url(#bp-hatch-teal)" fillOpacity="0.8" fillRule="evenodd" stroke="none" />
      <circle cx="580" cy="1720" r="1114" stroke="var(--teal)" strokeWidth="1" />
    </g>
    <g>
      <path d="M-534 1720a1114 1114 0 1 0 2228 0a1114 1114 0 1 0 -2228 0ZM-508 1720a1088 1088 0 1 0 2176 0a1088 1088 0 1 0 -2176 0Z" fill="var(--proto)" fillOpacity="0.16" fillRule="evenodd" stroke="none" />
      <circle cx="580" cy="1720" r="1088" stroke="var(--proto)" strokeWidth="1" />
    </g>
    <g>
      <path d="M-508 1720a1088 1088 0 1 0 2176 0a1088 1088 0 1 0 -2176 0ZM-484 1720a1064 1064 0 1 0 2128 0a1064 1064 0 1 0 -2128 0Z" fill="url(#bp-hatch-moon)" fillOpacity="0.8" fillRule="evenodd" stroke="none" />
      <circle cx="580" cy="1720" r="1064" stroke="var(--moon)" strokeWidth="1" />
    </g>
    <circle cx="580" cy="1720" r="1064" fill="url(#bp-hatch-shade)" opacity="0.45" stroke="none" />
    <circle cx="580" cy="1720" r="1200" stroke="var(--tangerine)" strokeWidth="1.5" />

    {/* Ringed gas giant on top-left */}
    <g>
      <g transform="rotate(-18 155 135)">
        <ellipse cx="155" cy="135" rx="110.2" ry="24.36" stroke="var(--tangerine)" strokeWidth="1.5" />
        <ellipse cx="155" cy="135" rx="100.2" ry="19.36" stroke="var(--tangerine)" strokeDasharray="2 3" />
        <ellipse cx="155" cy="135" rx="124.2" ry="31.36" stroke="var(--teal)" strokeDasharray="6 4" />
      </g>
      <circle cx="155" cy="135" r="58" fill="var(--bg)" stroke="none" />
      <circle cx="155" cy="135" r="58" fill="var(--info)" fillOpacity="0.14" stroke="none" />
      <g clipPath="url(#bp-planet-body)" transform="rotate(-18 155 135)">
        <rect x="97" y="106" width="116" height="17.4" fill="url(#bp-hatch-planet)" stroke="none" />
        <path d="M97 140.8H213M97 149.5H213" stroke="var(--proto)" strokeDasharray="2 3" />
        <rect x="97" y="166.9" width="116" height="34.8" fill="url(#bp-hatch-planet)" stroke="none" />
      </g>
      <circle cx="155" cy="135" r="58" stroke="var(--info)" strokeWidth="1.5" />
      <g clipPath="url(#bp-planet-front)">
        <g transform="rotate(-18 155 135)">
          <ellipse cx="155" cy="135" rx="110.2" ry="24.36" stroke="var(--tangerine)" strokeWidth="1.5" />
          <ellipse cx="155" cy="135" rx="100.2" ry="19.36" stroke="var(--tangerine)" strokeDasharray="2 3" />
          <ellipse cx="155" cy="135" rx="124.2" ry="31.36" stroke="var(--teal)" strokeDasharray="6 4" />
        </g>
      </g>
    </g>

    {/* Left orbital satellite */}
    <circle cx="70" cy="300" opacity="0.6" r="30" stroke="var(--success)" strokeDasharray="2 4" />
    <circle cx="70" cy="300" fill="url(#bp-hatch-teal)" r="13" stroke="var(--teal)" strokeWidth="1.5" />
    <circle cx="100" cy="300" fill="var(--success)" r="3" stroke="none" />

    {/* Right crescent moonlet */}
    <circle cx="1268" cy="480" r="42" fill="var(--proto)" fillOpacity="0.1" stroke="var(--proto)" strokeWidth="1.5" />
    <g clipPath="url(#bp-moonlet-clip)" stroke="var(--proto)">
      <rect x="0" y="0" width="1344" height="700" fill="url(#bp-hatch-moonlet)" mask="url(#bp-moonlet-mask)" stroke="none" />
      <ellipse cx="1254" cy="468" rx="9" ry="7" />
      <ellipse cx="1278" cy="454" rx="4" ry="3" />
      <ellipse cx="1282" cy="496" rx="6" ry="5" />
    </g>
    <ellipse cx="1268" cy="480" opacity="0.6" rx="68" ry="52" stroke="var(--success)" strokeDasharray="1 4" transform="rotate(20 1268 480)" />

    {/* Ascent trajectory + rocket */}
    <path d="M1000 470C1080 430 1130 360 1150 280" opacity="0.7" stroke="var(--tangerine)" strokeDasharray="10 4 2 4" />
    <g strokeWidth="1.25" transform="translate(1166 232) rotate(24)">
      <path d="M-6 32Q0 60 6 32" stroke="var(--tangerine)" strokeDasharray="2 2" />
      <path d="M-3 32Q0 48 3 32" stroke="var(--yellow)" />
      <path d="M-10 10L-20 30H-8ZM10 10L20 30H8Z" fill="var(--proto)" fillOpacity="0.2" stroke="var(--proto)" />
      <path d="M0 -34C14 -20 12 10 8 30H-8C-12 10 -14 -20 0 -34Z" fill="currentColor" fillOpacity="0.06" />
      <path d="M-9 -14C-4 -18 4 -18 9 -14M-8 22H8" opacity="0.6" />
      <circle cx="0" cy="0" r="5" stroke="var(--success)" />
    </g>

    {/* Blueprint callout labels */}
    <g opacity="0.72" className="bp-svg-label">
      <text x="240" y="60">RING PLANE 18°</text>
      <text x="240" y="74">Ø 116 · 3 RINGS</text>
      <text x="1190" y="196">AP-01 // ASCENT</text>
      <text x="1192" y="484" textAnchor="end">IIT (BHU)</text>
      <text x="60" y="580">AI SAFETY · V2.6</text>
    </g>
  </svg>
);

export const CopyButton = ({ text, label = 'Copy' }) => {
  const handleClick = (e) => {
    const btn = e.currentTarget;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    btn.dataset.copied = 'true';
    window.setTimeout(() => {
      if (btn) delete btn.dataset.copied;
    }, 1500);
  };

  return (
    <button
      type="button"
      className="bp-copy-btn"
      onClick={handleClick}
      aria-label={label}
      title={label}
    >
      <svg className="bp-copy-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      </svg>
      <svg className="bp-check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
        <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
};
