const ART = {
  panels: [
    "................",
    "................",
    "ssssaaaaaaaassss",
    "s...a......a...s",
    "s.mma.llll.a.mms",
    "s...a......a...s",
    "s.mma.llll.a.mms",
    "s...a......a...s",
    "s.m.a.lll..a..ms",
    "s...a......a...s",
    "s.mma.llll.a.mms",
    "s...a......a...s",
    "s...a......a...s",
    "ssssaaaaaaaassss",
    "................",
    "................",
  ],
  vim: [
    "................",
    ".......aa.......",
    "......aaaa......",
    ".....aaaaaa.....",
    ".......aa.......",
    "...a........a...",
    "..aa..cccc..aa..",
    ".aaaa.cccc.aaaa.",
    ".aaaa.cccc.aaaa.",
    "..aa..cccc..aa..",
    "...a........a...",
    ".......aa.......",
    ".....aaaaaa.....",
    "......aaaa......",
    ".......aa.......",
    "................",
  ],
  links: [
    "................",
    "................",
    "................",
    "aa.aa......aa.aa",
    "a..a........a..a",
    "a..a........a..a",
    "a..a........a..a",
    "a..a..llll..a..a",
    "a..a..llll..a..a",
    "a..a........a..a",
    "a..a........a..a",
    "a..a........a..a",
    "aa.aa......aa.aa",
    "................",
    "................",
    "................",
  ],
  graph: [
    "................",
    "...........aa...",
    "..aa.......aa...",
    "..aa.......mm...",
    "....m.....m..m..",
    ".....m...m...m..",
    "......lll....m..",
    "......lll....m..",
    "......lllmmmmaa.",
    ".....m..m....aa.",
    "....m...m.......",
    ".aam....m.......",
    ".aam....m.......",
    "....mmmmaa......",
    "........aa......",
    "................",
  ],
  search: [
    "................",
    "................",
    "....aaaa........",
    "...a....a.......",
    "..a.ll...a......",
    "..a.l....a......",
    "..a......a......",
    "..a......a......",
    "...a....a.......",
    "....aaaa.dd.....",
    "..........dd....",
    "...........dd...",
    "............dd..",
    ".............dd.",
    "..............d.",
    "................",
  ],
  journal: [
    "................",
    "....m......m....",
    ".aaamaaaaaamaaa.",
    ".aaaaaaaaaaaaaa.",
    ".aaaaaaaaaaaaaa.",
    ".s............s.",
    ".s.ss..ss..ss.s.",
    ".s.ss..ss..ss.s.",
    ".s............s.",
    ".s.ss..ll..ss.s.",
    ".s.ss..ll..ss.s.",
    ".s............s.",
    ".s.ss..ss..ss.s.",
    ".s.ss..ss..ss.s.",
    ".ssssssssssssss.",
    "................",
  ],
  images: [
    "................",
    "................",
    ".mmmmmmmmmmmmmm.",
    ".m............m.",
    ".m.........ll.m.",
    ".m.........ll.m.",
    ".m...a........m.",
    ".m..aaa.......m.",
    ".m.aaaaa..d...m.",
    ".maaaaaaaddd..m.",
    ".maaaaaaaaddd.m.",
    ".maaaaaaaaadddm.",
    ".maaaaaaaaaaddm.",
    ".mmmmmmmmmmmmmm.",
    "................",
    "................",
  ],
  themes: [
    "................",
    ".ssssssssssssss.",
    ".slllllllllllls.",
    ".slllllllllllas.",
    ".sllllllllllaas.",
    ".slllllllllaaas.",
    ".sllllllllaaaas.",
    ".slllllllaaaaas.",
    ".sllllllaaaaaas.",
    ".slllllaaaaaaas.",
    ".sllllaaaaaaaas.",
    ".slllaaaaaaaaas.",
    ".sllaaaaaaaaaas.",
    ".slaaaaaaaaaaas.",
    ".ssssssssssssss.",
    "................",
  ],
  bolt: [
    "....aaa.",
    "...aaa..",
    "..aaa...",
    ".aaaaaa.",
    "....aaa.",
    "...aaa..",
    "..aa....",
    ".a......",
  ],
} satisfies Record<string, string[]>;

const FILL: Record<string, string> = {
  a: "fill-accent",
  d: "fill-accent-deep",
  l: "fill-text-strong",
  m: "fill-text-muted",
  s: "fill-border-strong",
  c: "fill-text-strong motion-safe:animate-blink",
};

export type PixelIconName = keyof typeof ART;

export function PixelIcon({
  name,
  className,
}: {
  name: PixelIconName;
  className?: string;
}) {
  const rows = ART[name];
  const rects: { x: number; y: number; width: number; fill: string }[] = [];

  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      let end = x + 1;
      while (end < row.length && row[end] === ch) end++;
      if (FILL[ch]) rects.push({ x, y, width: end - x, fill: FILL[ch] });
      x = end;
    }
  });

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${rows[0].length} ${rows.length}`}
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {rects.map((r) => (
        <rect
          key={`${r.x}-${r.y}`}
          x={r.x}
          y={r.y}
          width={r.width}
          height={1}
          className={r.fill}
        />
      ))}
    </svg>
  );
}
