import styles from "./home.module.css";

export function Glasses() {
  return (
    <svg className={styles.mark} viewBox="0 0 60 40" aria-hidden="true">
      <g stroke="currentColor" fill="none" strokeWidth="4.5">
        <circle cx="16" cy="22" r="12" />
        <circle cx="44" cy="22" r="12" />
        <path d="M26 19q4-5 8 0M1 15h5m48 0h5" />
      </g>
      <g fill="currentColor">
        <ellipse cx="19" cy="22" rx="3" ry="6" />
        <ellipse cx="47" cy="22" rx="3" ry="6" />
      </g>
    </svg>
  );
}

// The wider rings separate groups of fine grooves on the record.
const grooves = Array.from({ length: 73 }, (_, i) => {
  const radius = 151 + i * 2.25;
  const wide = radius % 38 < 3;
  return (
    <circle
      key={i}
      cx="320"
      cy="320"
      r={radius}
      opacity={wide ? 0.36 : (0.09 + Math.sin(radius / 2) * 0.042).toFixed(4)}
      strokeWidth={wide ? 1.25 : 0.84}
    />
  );
});

export function Vinyl({ reverse }: { reverse: boolean }) {
  return (
    <svg viewBox="0 0 640 640" aria-hidden="true">
      <defs>
        <pattern id="dots" patternUnits="userSpaceOnUse" width="5" height="5" patternTransform="rotate(34)">
          <circle r="1.35" cx="2.5" cy="2.5" fill="#fff6df" />
        </pattern>
        <path id="arc" d="M211 320a109 109 0 1 1 218 0" />
        <path id="arc2" d="M191 320a129 129 0 0 0 258 0" />
      </defs>
      <circle cx="320" cy="320" r="316" fill="#11100f" />
      <g fill="none" stroke="#fff6df">
        {grooves}
      </g>
      <path d="M320 320L60 155Q112 67 219 29ZM320 320L580 485Q528 573 421 611Z" fill="url(#dots)" opacity=".24" />
      <path d="M320 320L32 210L49 171ZM320 320L608 430L591 469Z" fill="url(#dots)" opacity=".12" />
      <circle cx="320" cy="320" r="147" fill="var(--label)" />
      <circle cx="320" cy="320" r="139" fill="none" stroke="currentColor" strokeWidth="2" />
      <g fontFamily="var(--big)" fontSize="23" fontWeight="900" letterSpacing="1.5" fill="currentColor" textAnchor="middle">
        <text>
          <textPath href="#arc" startOffset="50%">
            FATHUL BILAD
          </textPath>
        </text>
        <text>
          <textPath href="#arc2" startOffset="50%">
            {reverse ? "SIDE B • OFF DUTY" : "SIDE A • ON DUTY"}
          </textPath>
        </text>
      </g>
      <g fill="currentColor" fontWeight="bold" fontFamily="Courier New" fontSize="13" textAnchor="middle">
        <text x="208" y="337">
          33⅓
        </text>
        <text x="432" y="337">
          RPM
        </text>
      </g>
      <g fill="var(--cream)" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="277" cy="295" r="35" />
        <circle cx="363" cy="295" r="35" />
        <path d="M308 286Q320 276 332 286M242 285l-12-3M398 285l12-3" fill="none" />
        <path d="M262 248q12-10 27-7m61 0q17-4 27 7" strokeWidth="6" fill="none" />
        <g fill="currentColor" stroke="none">
          <ellipse cx="284" cy="294" rx="9" ry="18" />
          {!reverse && <ellipse cx="370" cy="294" rx="9" ry="18" />}
        </g>
        {reverse && <path d="M349 299q15-18 29-2" fill="none" strokeWidth="7" />}
        <path d="M265 350Q315 421 377 346M255 355l16-12m99-4 15 12" strokeWidth="8" fill="none" />
      </g>
      <circle cx="320" cy="320" r="7" stroke="currentColor" strokeWidth="2" fill="var(--paper)" />
    </svg>
  );
}
