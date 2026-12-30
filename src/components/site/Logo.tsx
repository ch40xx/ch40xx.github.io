import s from "./site.module.css";

// c and h as large dots in a 7 × 7 grid. Same drawing as design/logos/final.
const GRID = [
  "....X..",
  "....X..",
  "XXX.XXX",
  "X...X.X",
  "X...X.X",
  "X...X.X",
  "XXX.X.X",
];

// One round line per letter, through points on the same grid.
const LETTERS =
  "M106.5 25H97Q87 25 87 35V55Q87 65 97 65H106.5" +
  "M122.5 5V65M122.5 25H138.5Q148.5 25 148.5 35V65" +
  "M185 5L163.5 47H202M192.5 30V65" +
  "M217.5 20Q217.5 5 232.5 5Q247.5 5 247.5 20V50Q247.5 65 232.5 65Q217.5 65 217.5 50Z" +
  "M262 25L292.5 65M292.5 25L262 65";

export default function Logo() {
  return (
    <span className={s.logo}>
      <svg viewBox="0 0 70 70" fill="currentColor" aria-hidden="true">
        {GRID.flatMap((row, y) =>
          [...row].map((dot, x) => (
            <circle
              key={`${x},${y}`}
              cx={10 * x + 5}
              cy={10 * y + 5}
              r={dot === "X" ? 3.6 : 1.05}
            />
          )),
        )}
      </svg>
      <svg viewBox="85 0 210 70" className={s.logoName} aria-hidden="true">
        <path
          d={LETTERS}
          fill="none"
          stroke="currentColor"
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
