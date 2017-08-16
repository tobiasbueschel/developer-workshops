export type ParsedSlides = {
  slides: string[];
};

export type AgendaItem = {
  index: number;
  title: string;
  level: 1 | 2 | 3;
};

/**
 * Split markdown into slides.
 * Primary delimiter: a line containing only ---
 * Fallback: split on level-1/2 headings.
 */
export function splitSlides(markdown: string): ParsedSlides {
  const normalized = markdown.replace(/\r\n?/g, "\n").trim();
  const delimiter = /^---$/m;
  if (delimiter.test(normalized)) {
    const slides = normalized
      .split(/\n\s*---\s*\n/m)
      .map((s) => s.trim())
      .filter(Boolean);
    return { slides: slides.length > 0 ? slides : [normalized] };
  }

  const lines = normalized.split(/\n/);
  const slides: string[] = [];
  let current: string[] = [];
  const push = () => {
    const chunk = current.join("\n").trim();
    if (chunk) slides.push(chunk);
    current = [];
  };

  for (const line of lines) {
    if (/^#{1,2}\s+/.test(line) && current.length > 0) {
      push();
    }
    current.push(line);
  }
  push();

  return { slides: slides.length > 0 ? slides : [normalized] };
}

/**
 * Build an agenda from slide content.
 * Strategy: split into slides first, then for each slide, pick the first
 * markdown heading line (prefer level-1, then any heading). If no heading
 * exists, fall back to the first non-empty line (truncated).
 */
export function extractAgendaFromMarkdown(markdown: string): AgendaItem[] {
  const { slides } = splitSlides(markdown);
  const items: AgendaItem[] = slides.map((slide, i) => {
    const lines = slide.split(/\n/);
    let title = "Untitled";
    let level: 1 | 2 | 3 = 1;

    // Look for H2 or H3 headings only
    for (const line of lines) {
      const h2Match = /^##\s+(.+?)\s*$/.exec(line);
      const h3Match = /^###\s+(.+?)\s*$/.exec(line);

      if (h2Match) {
        title = h2Match[1].trim();
        level = 2;
        break;
      }
      if (h3Match) {
        title = h3Match[1].trim();
        level = 3;
        break;
      }
    }

    // Fallback to first non-empty text
    if (title === "Untitled") {
      const firstText = lines.find((l) => l.trim().length > 0) || "";
      title = firstText.replace(/^>\s*/, "").trim();
      if (title.length > 80) title = `${title.slice(0, 77)}...`;
      if (!title) title = `Slide ${i + 1}`;
    }

    return { index: i, title, level };
  });
  return items;
}
