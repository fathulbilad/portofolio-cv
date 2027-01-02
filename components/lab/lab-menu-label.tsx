import styles from "./lab.module.css";

const glyphs: Record<string, [number, string]> = {
  A: [66, 'M0 80 19 2 49 0 66 78 43 80 40 64 24 65 22 80ZM27 49 38 48 32 19Z'],
  C: [60, 'M60 28 39 30Q40 14 31 15Q22 16 22 41T31 65Q40 65 39 48L60 46Q62 80 30 81Q-1 82 0 40Q0 -1 32 -1Q62 -1 60 28Z'],
  D: [62, 'M0 1 29 0Q62 -1 62 39Q62 80 28 80H0ZM22 16V64Q41 68 40 39Q40 14 22 16Z'],
  E: [51, 'M0 1 51 0 49 17 22 18 22 31 45 30 45 47 22 47 22 62 51 61 50 79 0 80Z'],
  F: [49, 'M0 0H49L48 18H22L21 34 43 33 42 51H21V80H0Z'],
  G: [63, 'M61 26 40 27Q41 14 32 15Q22 15 22 41Q22 66 32 65Q42 65 42 48H30V34H62V79H50L47 72Q41 81 28 81Q0 81 0 41Q0 0 32 -1Q60 -1 61 26Z'],
  I: [22, 'M0 0H22V80H0Z'],
  i: [23, 'M1 2 23 0 22 19 0 21ZM2 27 22 25 23 79 2 80Z'],
  J: [54, 'M7 0H54V55Q54 81 26 81Q-2 81 0 52L19 51Q18 66 26 66Q32 66 32 55V16H7Z'],
  L: [49, 'M0 1 23 0 22 61 49 59 47 80H0Z'],
  M: [81, 'M0 80 2 0 29 0 41 44 52 0H79L81 80H61L60 34 48 80H33L21 34 20 80Z'],
  N: [62, 'M0 80V1H21L42 42 40 0H61L62 79 41 80 20 39 21 79Z'],
  O: [64, 'M32 -1Q64 -1 64 40Q64 81 32 81Q0 81 0 40Q0 -1 32 -1ZM32 16Q22 16 22 40Q22 64 32 64Q42 64 42 40Q42 16 32 16Z'],
  P: [57, 'M0 0H29Q57 -1 57 27T24 54H22V80H0ZM22 15V38Q36 40 36 26Q36 14 22 15Z'],
  R: [62, 'M0 0H29Q58 -1 58 24Q58 42 45 46L62 79 38 80 26 51H22V80H0ZM22 15V36Q37 37 37 25Q37 13 22 15Z'],
  S: [56, 'M55 23 35 25Q35 13 27 14Q20 14 21 21Q21 26 37 32Q57 40 56 57Q55 81 27 81Q0 81 0 55L21 53Q21 67 29 66Q37 65 35 57Q34 52 18 46Q-1 38 1 21Q3 -1 29 -1Q54 -1 55 23Z'],
  T: [57, 'M0 1 57 0 56 18 40 19 39 80H17L18 19H0Z'],
  U: [62, 'M0 0H22V53Q22 65 31 65T40 53V0H62V55Q62 81 31 81T0 55Z'],
  Y: [64, 'M0 0H24L33 31 42 0H64L43 51V80H21V51Z'],
  '&': [70, 'M53 19Q53 31 40 39L48 48 53 38 69 42 59 59 70 71 54 82 46 73Q35 82 22 81Q0 79 0 59Q0 46 15 36Q7 27 8 18Q9 -1 31 -1Q53 -1 53 19ZM25 18Q25 23 30 28Q37 23 37 18Q37 13 31 13Q25 13 25 18ZM24 48Q17 55 20 61Q24 70 36 61Z'],
  '.': [24, 'M1 58H24V80H0Z']
};

// Word, letter heights, rotations and inverted tiles. The last line is the masthead.
const layouts: [string, number[], number[], number[]][] = [
 ['LiFE LATELY',[1.1,.84,.95,.76,0,.88,1.04,.85,.82,.98,1.11],[-8,7,-3,6,0,-9,4,1,-7,4,10],[3,7]],
 ['GAMES',[1.14,.83,1.06,.79,.99],[-5,4,-4,9,-4],[3]],
 ['MUSiC',[1.08,.86,1.04,.89,1.13],[-6,7,-8,9,3],[1]],
 ['PROJECTS',[1.13,.86,.8,1.08,.79,1,.9,1.04],[-9,5,-7,3,8,-6,6,3],[2,6]],
 ['ODDS & ENDS',[1.08,.85,1.04,.86,0,.74,0,.91,1.09,.82,1.04],[-6,6,-5,7,0,-9,0,-6,5,-3,8],[1,5,9]],
 ['OFF DUTY.',[1.06,.82,1.03,0,.94,.82,1,1.07,1],[-7,6,-5,0,6,-8,4,9,5],[1,4]]
];

// Build the cutouts once. Changing the active ticket only changes CSS.
const labels = layouts.map(([word, heights, angles, tiles], index) => {
  let x = 0;
  const letters = [...word].map((letter, i) => {
    if (letter === " ") {
      x += 19;
      return null;
    }
    const vinyl = letter === "O" && i === 0;
    const [width, path] = vinyl ? [index === 4 ? 119 : 113, ""] as const : glyphs[letter];
    const tile = tiles.includes(i);
    const scale = vinyl ? width / 90 : tile ? .9 : 1;
    const offset = [-2, 3, 0, 4, -1, 2, -2, 1][(i + index) % 8];
    const center = x + width / 2;
    x += width + (tile || tiles.includes(i + 1) ? 12 : 6);
    const transform = `translate(${center} ${41 + offset}) rotate(${vinyl ? 0 : angles[i]}) scale(${scale} ${heights[i]}) translate(${vinyl ? -45 : -width / 2} -40)`;
    return <g key={i} transform={transform}>
      {tile && <path d={`M-7 -8 L${width + 7} -4 L${width + 9} 86 L-5 89 Z`} className={styles.tile} />}
      {vinyl ? <>
        <ellipse cx="45" cy="40" rx="44" ry="41" />
        {[26, 32, 37].map(r => <ellipse key={r} cx="45" cy="40" rx={r + 2} ry={r} fill="none" stroke="var(--tile)" strokeWidth="1.2" strokeDasharray="33 5 12 45" />)}
        <ellipse cx="45" cy="40" rx="20" ry="19" fill="var(--tile)" />
        <circle cx="45" cy="40" r="4.2" />
      </> : <path d={path} fillRule="evenodd" className={tile ? styles.inverted : styles.print} />}
    </g>;
  });
  return <svg key={word} className={styles.glyphs} aria-hidden="true" preserveAspectRatio="none" viewBox={`-4 -12 ${x + 6} 106`}>{letters}</svg>;
});

export function OffDutyMark() {
  return labels[5];
}

export function LabMenuLabel({ index }: { index: number }) {
  return <span className={styles.type} data-menu-label="">
    <span className={styles.ticket} data-menu-highlight="" aria-hidden="true">
      <span>{String(index + 1).padStart(2, "0")}</span>
    </span>
    {labels[index]}
  </span>;
}
