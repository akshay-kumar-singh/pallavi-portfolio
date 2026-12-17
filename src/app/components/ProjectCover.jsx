/* Illustrated covers for the projects, drawn in the site's navy and teal.
   Swap them for real screenshots later if you like (an <img> inside .cover works the same). */

const BG = "#0f1a2e";
const PANEL = "#0b1323";
const BAR = "#131f36";
const CARD = "#16223a";
const LINE = "#24324d";
const LINE_STRONG = "#2c3c5a";
const TEXT = "#e6edf7";
const MUTED = "#a1afc4";
const FAINT = "#6c7b93";
const TEAL = "#2dd4bf";
const TEAL_DIM = "#1d6b66";
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

function Grid({ id }) {
  return (
    <>
      <defs>
        <pattern id={id} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="#ffffff" strokeOpacity="0.04" />
        </pattern>
      </defs>
      <rect width="640" height="400" fill={BG} />
      <rect width="640" height="400" fill={`url(#${id})`} />
    </>
  );
}

function WindowChrome({ x, y, w, title }) {
  return (
    <>
      <path d={`M${x} ${y + 14}a14 14 0 0 1 14-14h${w - 28}a14 14 0 0 1 14 14v20H${x}z`} fill={BAR} />
      {[0, 14, 28].map((dx) => (
        <circle key={dx} cx={x + 20 + dx} cy={y + 17} r="4" fill={LINE_STRONG} />
      ))}
      <text x={x + 70} y={y + 21} fontSize="10.5" fontFamily={MONO} fill={MUTED}>
        {title}
      </text>
    </>
  );
}

const CODE = [
  [0, [[40, TEAL], [70, "#cbd5e1"], [24, FAINT]]],
  [1, [[30, "#7dd3fc"], [58, "#cbd5e1"]]],
  [1, [[26, TEAL], [90, "#cbd5e1"]]],
  [2, [[34, "#7dd3fc"], [66, "#cbd5e1"], [20, FAINT]]],
  [3, [[48, TEAL], [52, "#cbd5e1"]]],
  [2, [[22, "#7dd3fc"], [80, "#cbd5e1"]]],
  [1, [[12, FAINT]]],
  [1, [[36, TEAL], [44, "#cbd5e1"]]],
];

function DsaForgeCover() {
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label="Illustration of DSA Forge: a code editor, a 26-week plan, an AI coach hint and a mock interview score">
      <Grid id="pl-dsa-grid" />

      {/* Editor */}
      <rect x="40" y="40" width="360" height="250" rx="14" fill={PANEL} stroke={LINE} />
      <WindowChrome x={40} y={40} w={360} title="two_sum.py" />
      <rect x="336" y="48" width="52" height="18" rx="5" fill={TEAL} />
      <text x="362" y="60.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#06201f">
        RUN ▸
      </text>
      <rect x="40" y="148" width="360" height="20" fill={TEAL} fillOpacity="0.08" />
      {CODE.map(([indent, segs], row) => {
        const y = 96 + row * 20;
        let x = 84 + indent * 16;
        return (
          <g key={row}>
            <rect x="56" y={y} width="12" height="6" rx="3" fill={LINE_STRONG} />
            {segs.map(([w, color], i) => {
              const seg = <rect key={i} x={x} y={y} width={w} height="6" rx="3" fill={color} fillOpacity={color === "#cbd5e1" ? 0.55 : 0.9} />;
              x += w + 8;
              return seg;
            })}
          </g>
        );
      })}

      {/* 26-week plan */}
      <rect x="424" y="40" width="176" height="152" rx="14" fill={CARD} stroke={LINE_STRONG} />
      <text x="441" y="64" fontSize="11.5" fontWeight="700" fill={TEXT}>
        26-week plan
      </text>
      <text x="441" y="80" fontSize="9.5" fontFamily={MONO} fill={FAINT}>
        week 7 · day 3
      </text>
      {Array.from({ length: 28 }, (_, i) => {
        const col = i % 7;
        const row = Math.floor(i / 7);
        const done = i < 17;
        return (
          <rect
            key={i}
            x={441 + col * 21}
            y={94 + row * 22}
            width="16"
            height="16"
            rx="4"
            fill={done ? TEAL : LINE}
            fillOpacity={done ? [0.95, 0.6, 0.8, 0.45][i % 4] : 1}
          />
        );
      })}

      {/* AI coach hint */}
      <rect x="300" y="212" width="290" height="96" rx="14" fill={CARD} stroke={LINE_STRONG} />
      <circle cx="326" cy="238" r="12" fill={TEAL} />
      <path d="M326 230.5l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#06201f" />
      <text x="346" y="235" fontSize="11.5" fontWeight="700" fill={TEXT}>
        AI coach
      </text>
      <text x="346" y="249" fontSize="9.5" fill={FAINT}>
        hints only — never the answer
      </text>
      <rect x="316" y="262" width="210" height="6" rx="3" fill={MUTED} fillOpacity="0.35" />
      <rect x="316" y="274" width="160" height="6" rx="3" fill={MUTED} fillOpacity="0.35" />
      <rect x="500" y="276" width="76" height="20" rx="6" fill="none" stroke={TEAL} />
      <text x="538" y="289.5" textAnchor="middle" fontSize="9" fontWeight="700" fill={TEAL}>
        Next hint
      </text>

      {/* Mock interview score */}
      <rect x="40" y="308" width="240" height="56" rx="12" fill={CARD} stroke={LINE_STRONG} />
      <text x="56" y="330" fontSize="9.5" fontFamily={MONO} fill={FAINT}>
        mock interview
      </text>
      <text x="56" y="352" fontSize="17" fontWeight="700" fill={TEAL}>
        3.6 / 4.0
      </text>
      <rect x="160" y="324" width="100" height="6" rx="3" fill={LINE} />
      <rect x="160" y="324" width="86" height="6" rx="3" fill={TEAL} />
      <rect x="160" y="340" width="100" height="6" rx="3" fill={LINE} />
      <rect x="160" y="340" width="70" height="6" rx="3" fill={TEAL} fillOpacity="0.6" />
    </svg>
  );
}

const BARS = [40, 62, 48, 90, 72, 110, 84, 96, 124, 100, 116, 136];
const EVENTS = [
  ["push · main", "now"],
  ["pull_request", "1m"],
  ["push · dev", "4m"],
  ["push · main", "9m"],
  ["pull_request", "12m"],
];

function GithubDashboardCover() {
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label="Illustration of the GitHub activity dashboard: stat tiles, a weekly commits chart and a live webhook event feed">
      <Grid id="pl-gh-grid" />

      <rect x="40" y="40" width="396" height="320" rx="14" fill={PANEL} stroke={LINE} />
      <WindowChrome x={40} y={40} w={396} title="activity-dashboard" />

      {[
        ["Commits", "342"],
        ["Pull requests", "58"],
        ["Streak", "14 days"],
      ].map(([label, value], i) => {
        const x = 56 + i * 124;
        return (
          <g key={label}>
            <rect x={x} y="90" width="116" height="60" rx="10" fill={BAR} stroke="#1f2c44" />
            <text x={x + 14} y="110" fontSize="9.5" fill={FAINT}>
              {label}
            </text>
            <text x={x + 14} y="135" fontSize="17" fontWeight="700" fill={i === 2 ? TEAL : TEXT}>
              {value}
            </text>
          </g>
        );
      })}

      <rect x="56" y="164" width="364" height="180" rx="10" fill={BAR} stroke="#1f2c44" />
      <text x="72" y="186" fontSize="10.5" fontWeight="700" fill={TEXT}>
        Commits per week
      </text>
      {[232, 280].map((y) => (
        <line key={y} x1="72" y1={y} x2="404" y2={y} stroke="#1f2c44" />
      ))}
      {BARS.map((h, i) => (
        <rect key={i} x={76 + i * 27.5} y={326 - h} width="17" height={h} rx="4" fill={i > 8 ? TEAL : TEAL_DIM} />
      ))}

      {/* Webhook event feed */}
      <rect x="456" y="40" width="152" height="320" rx="14" fill={CARD} stroke={LINE_STRONG} />
      <text x="472" y="66" fontSize="11.5" fontWeight="700" fill={TEXT}>
        Live events
      </text>
      <circle cx="590" cy="62" r="4" fill={TEAL} />
      <circle cx="590" cy="62" r="8" fill="none" stroke={TEAL} strokeOpacity="0.35" />
      {EVENTS.map(([label, time], i) => {
        const y = 92 + i * 52;
        return (
          <g key={i}>
            <rect x="472" y={y} width="22" height="22" rx="6" fill={BAR} stroke={LINE_STRONG} />
            <circle cx="483" cy={y + 11} r="3.5" fill={label.startsWith("push") ? TEAL : "#7dd3fc"} />
            <text x="502" y={y + 9} fontSize="9.5" fontFamily={MONO} fill={TEXT}>
              {label}
            </text>
            <rect x="502" y={y + 15} width={[70, 54, 62, 48, 58][i]} height="5" rx="2.5" fill={LINE_STRONG} />
            <text x="594" y={y + 9} textAnchor="end" fontSize="8.5" fill={FAINT}>
              {time}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function ProjectCover({ id }) {
  return id === "github-dashboard" ? <GithubDashboardCover /> : <DsaForgeCover />;
}
