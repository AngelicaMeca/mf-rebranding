import GithubSlugger from "github-slugger";

export type TocItem = { id: string; text: string; level: number };

/**
 * Extrae el índice (tabla de contenidos) de un contenido Markdown.
 * Sólo considera encabezados de nivel 2 y 3.
 *
 * Usa el mismo `github-slugger` que `rehype-slug` (con el que se generan los
 * `id` en el render), por lo que los anclas coinciden exactamente.
 */
export function extractToc(content: string): TocItem[] {
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];
  let inCodeBlock = false;

  for (const rawLine of content.split("\n")) {
    const line = rawLine.trim();

    // Ignora el contenido dentro de bloques de código ```...```
    if (line.startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = /^(#{2,3})\s+(.+?)\s*#*$/.exec(line);
    if (!match) continue;

    const level = match[1].length;
    // Limpia formato inline básico (negrita, cursiva, código, enlaces).
    const text = match[2]
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/[*_`]/g, "")
      .trim();

    if (!text) continue;
    items.push({ id: slugger.slug(text), text, level });
  }

  return items;
}
