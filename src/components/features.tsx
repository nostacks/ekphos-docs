import { PixelIcon, type PixelIconName } from "./pixel-icon";

const FEATURES: { icon: PixelIconName; name: string; body: string }[] = [
  {
    icon: "panels",
    name: "Three panels",
    body: "Notes on the left, content in the middle, outline on the right. Tab moves between them.",
  },
  {
    icon: "vim",
    name: "Vim keybindings",
    body: "Navigate and edit with hjkl, w, b, 0, $ and the motions you already know.",
  },
  {
    icon: "links",
    name: "Wiki links",
    body: "Link notes with [[note]] and get autocomplete as you type.",
  },
  {
    icon: "graph",
    name: "Graph view",
    body: "See how your notes connect in an interactive graph with Ctrl+g.",
  },
  {
    icon: "search",
    name: "Fast search",
    body: "Fuzzy file search and full text search across every note with Ctrl+k.",
  },
  {
    icon: "journal",
    name: "Journal",
    body: "Open or create today's dated note with a single key.",
  },
  {
    icon: "images",
    name: "Inline images",
    body: "Preview images in iTerm2, Kitty, WezTerm, Ghostty and Sixel terminals.",
  },
  {
    icon: "themes",
    name: "Themes",
    body: "TOML based theming with a live theme picker on Ctrl+t.",
  },
];

export function Features() {
  return (
    <section className="mt-10">
      <h2 className="font-medium text-text-muted">Features</h2>
      <ul className="mt-4 grid gap-px border border-border bg-border @min-[30rem]:grid-cols-2">
        {FEATURES.map((f) => (
          <li key={f.name} className="bg-bg p-5">
            <PixelIcon name={f.icon} className="size-12" />
            <h3 className="mt-4 font-medium text-text-strong">{f.name}</h3>
            <p className="mt-2 leading-relaxed text-text-muted">{f.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
