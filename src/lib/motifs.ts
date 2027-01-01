const INDIGO = '#22308f',
  MID = '#8794d8',
  TINT = '#c9d1f2',
  PALE = '#fbfbf8',
  WHITE = '#fff';
const PETAL = 'M0-5C15-19 17-43 0-65C-17-43-15-19 0-5Z';
const SEED = 'M0-23C4-29 4-39 0-46C-4-39-4-29 0-23Z';

const at = (x: number, y: number, s: string, turn = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${turn})">${s}</g>`;
type Break = (n: number, part: string) => string;
type Motif = { bg: string; breaks: string[]; draw: (b: Break) => string };
const CORNERS = [
  [0, 0],
  [100, 0],
  [0, 100],
  [100, 100],
];
const core = (s: string) => `<g class="core">${s}</g>`;
const GONE = 'scale(0)';
const define = <K extends string>(m: Record<K, Motif>) => m;

const motifs = define({
  kawung: {
    bg: INDIGO,
    breaks: [
      'rotate(22deg)',
      GONE,
      'rotate(90deg)',
      'scale(.55)',
      GONE,
      'translate(0,17px)',
      'scale(.45,1)',
      'scale(2.7,1.6)',
    ],
    draw: (b) =>
      core(
        [45, 135, 225, 315]
          .map((d, i) => {
            const seed = at(
              0,
              -34.5,
              b(
                [8, 3, 5, 0][i],
                `<path transform="translate(0 34.5)" d="${SEED}" fill="${INDIGO}"/>`,
              ),
            );
            return at(
              50,
              50,
              b(
                [4, 6, 2, 1][i],
                b(i === 2 ? 7 : 0, `<path d="${PETAL}" fill="${WHITE}"/>${seed}`),
              ),
              d,
            );
          })
          .join(''),
      ),
  },
  batik: {
    bg: PALE,
    breaks: [GONE, GONE, 'rotate(22deg)', 'scale(.5)', 'scale(2.4)'],
    draw: (b) => {
      const small = [0, 90, 180, 270]
        .map((d) =>
          at(0, 0, `<path d="M0-3C7-9 7-16 0-22C-7-16-7-9 0-3Z" fill="${MID}"/>`, d),
        )
        .join('');
      const p = `<path d="M0-9C10-17 10-32 0-43C-10-32-10-17 0-9Z" fill="${INDIGO}"/>`;
      return (
        core(
          [0, 45, 90, 135, 180, 225, 270, 315]
            .map((d, i) => at(50, 50, b([0, 1, 0, 4, 0, 0, 3, 0][i], p), d))
            .join('') + at(50, 50, b(2, b(5, `<circle r="6" fill="${INDIGO}"/>`))),
        ) + CORNERS.map(([x, y]) => at(x, y, small)).join('')
      );
    },
  },
  gold: {
    bg: INDIGO,
    breaks: [
      'translate(11px,-11px) rotate(20deg)',
      GONE,
      'scale(.62)',
      'rotate(45deg)',
      'scale(1.75)',
    ],
    draw: (b) => {
      const ring = `<circle r="42" fill="none" stroke="${TINT}" stroke-width="5"/>`;
      const gem = `<path d="M0-15L15 0L0 15L-15 0Z" fill="${WHITE}"/><path d="M0-15L5 0L0 15L-5 0Z" fill="${MID}"/>`;
      return (
        CORNERS.map(([x, y]) => at(x, y, ring)).join('') +
        at(50, 50, b(3, ring)) +
        core(at(50, 50, b(1, b(2, b(4, b(5, gem))))))
      );
    },
  },
  gym: {
    bg: PALE,
    breaks: [GONE, 'rotate(-18deg)', 'scale(1,.45)', 'translate(20px,0)', GONE],
    draw: (b) => {
      const plate = (x: number, h: number, c: string) =>
        `<rect x="${x}" y="${-h / 2}" width="8" height="${h}" rx="3" fill="${c}"/>`;
      return (
        CORNERS.map(
          ([x, y]) => `<path d="M${x} ${y - 11}l11 11-11 11-11-11z" fill="${TINT}"/>`,
        ).join('') +
        core(
          at(
            50,
            50,
            b(
              2,
              b(
                5,
                `<rect x="-42" y="-2.5" width="84" height="5" rx="2" fill="${INDIGO}"/>`,
              ) +
                b(3, plate(-34, 50, INDIGO)) +
                b(4, plate(-22, 34, MID)) +
                plate(26, 50, INDIGO) +
                b(1, plate(14, 34, MID)),
            ),
          ),
        )
      );
    },
  },
  maja: {
    bg: INDIGO,
    breaks: ['rotate(24deg)', GONE, 'translate(15px,-3px)', 'scale(.5)', GONE],
    draw: (b) => {
      const line = (d: string) =>
        `<path d="${d}" stroke="${MID}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
      return (
        [45, 135, 225]
          .map((t) => at(50, 50, b(t === 225 ? 5 : 0, line('M0 0V-70')), t))
          .join('') +
        at(50, 50, b(1, line('M0 0V-52')), 315) +
        CORNERS.map(
          ([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="${WHITE}"/>`,
        ).join('') +
        core(
          at(
            50,
            50,
            b(
              3,
              b(
                4,
                `<circle r="19" fill="${TINT}"/>` +
                  b(2, `<circle r="8" fill="${INDIGO}"/>`),
              ),
            ),
          ),
        )
      );
    },
  },
  iccn: {
    bg: PALE,
    breaks: [GONE, GONE, 'translate(17px,0)', 'scale(1.8)', 'scale(2.67,1)'],
    draw: (b) => {
      const w = (x: number, y: number) =>
        `<rect x="${x}" y="${y}" width="9" height="11" fill="${WHITE}"/>`;
      return core(
        `<path d="M4 100V40L22 24L40 40V100Z" fill="${MID}"/><path d="M50 100V10H86V100Z" fill="${INDIGO}"/>` +
          b(3, `<rect x="60" y="2" width="16" height="8.5" fill="${INDIGO}"/>`) +
          at(22, 100, b(2, `<path d="M-7 0V-22a7 7 0 0 1 14 0V0Z" fill="${WHITE}"/>`)) +
          at(22, 48, b(4, `<circle r="6" fill="${WHITE}"/>`)) +
          w(56, 22) +
          w(71, 22) +
          at(56, 44, b(5, w(0, 0))) +
          w(56, 66) +
          w(71, 66) +
          at(75.5, 49.5, b(1, `<g transform="translate(-75.5 -49.5)">${w(71, 44)}</g>`)),
      );
    },
  },
  data: {
    bg: INDIGO,
    breaks: ['scale(3)', GONE, 'translate(11px,0)', 'scale(.35)', 'scale(1.8)'],
    draw: (b) =>
      core(
        [0, 1, 2, 3]
          .flatMap((y) =>
            [0, 1, 2, 3].map((x) => {
              const mid = (n: number) => n === 1 || n === 2,
                r = mid(x) && mid(y) ? 10.5 : mid(x) || mid(y) ? 6.5 : 3.2;
              const n =
                (
                  { '3,0': 1, '1,1': 2, '2,3': 3, '2,1': 4, '0,2': 5 } as Record<
                    string,
                    number
                  >
                )[`${x},${y}`] ?? 0;
              return at(
                12.5 + x * 25,
                12.5 + y * 25,
                b(n, `<circle r="${r}" fill="${r > 10 ? WHITE : TINT}"/>`),
              );
            }),
          )
          .join(''),
      ),
  },
});
export type MotifId = keyof typeof motifs;

const wrap = (s: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${s}</svg>`;
export function motif(id: MotifId) {
  const m = motifs[id];
  const good = wrap(m.draw((_, part) => part));
  return {
    bg: m.bg,
    tile: `url("data:image/svg+xml,${encodeURIComponent(good).replace(/'/g, '%27')}")`,
    good,
    broken: (n: number) =>
      m.draw((k, part) =>
        k === n ? `<g class="odd" style="--o:${m.breaks[n - 1]}">${part}</g>` : part,
      ),
  };
}
