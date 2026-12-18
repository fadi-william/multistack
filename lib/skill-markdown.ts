import { getLanguage } from './languages';

/**
 * Turns a page's MDX source into portable Markdown for Agent Skills.
 * Each language variant is wrapped in `<!--lang:id-->` … `<!--/lang-->`
 * markers so the browser can keep only the languages a reader picks.
 */
export function toSkillMarkdown(source: string): string {
  const body = source.replace(/^---\n[\s\S]*?\n---\n/, '');
  const out: string[] = [];
  let inFence = false;
  let fence = '';

  for (const line of body.split('\n')) {
    const fenceMatch = /^(`{3,}|~{3,})/.exec(line);
    if (fenceMatch && (!inFence || line.startsWith(fence))) {
      if (!inFence) fence = fenceMatch[1];
      inFence = !inFence;
      out.push(line);
      continue;
    }
    if (inFence) {
      out.push(line);
      continue;
    }

    const mermaid = /^<Mermaid chart=\{(.*)\} \/>$/.exec(line);
    if (mermaid) {
      out.push('```mermaid', JSON.parse(mermaid[1]) as string, '```');
      continue;
    }
    if (line === '<CodeTabs>' || line === '</CodeTabs>' || line === '<Cards>' || line === '</Cards>') continue;
    const card = /^\s*<Card\s+(.*?)\s*\/>$/.exec(line);
    if (card) {
      const attr = (key: string) => new RegExp(`${key}=("(?:[^"\\\\]|\\\\.)*")`).exec(card[1])?.[1];
      const title = attr('title');
      const description = attr('description');
      if (title) {
        out.push(`- **${JSON.parse(title) as string}**${description ? `: ${JSON.parse(description) as string}` : ''}`);
      }
      continue;
    }
    const tab = /^<CodeTab lang="(\w+)">$/.exec(line);
    if (tab) {
      out.push(`<!--lang:${tab[1]}-->`, `**${getLanguage(tab[1])?.label ?? tab[1]}**`);
      continue;
    }
    if (line === '</CodeTab>') {
      out.push('<!--/lang-->');
      continue;
    }
    out.push(unescapeProse(line));
  }

  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

function unescapeProse(line: string): string {
  return line
    .split(/(`+[^`]*?`+)/)
    .map((part, i) =>
      i % 2 === 1 ? part : part.replace(/\\([{}])/g, '$1').replace(/&lt;/g, '<'),
    )
    .join('');
}

/** Keeps only the selected languages' variants and removes the markers. */
export function filterLanguages(markdown: string, keep: string[]): string {
  return markdown
    .replace(/<!--lang:(\w+)-->\n?([\s\S]*?)<!--\/lang-->\n?/g, (_, id: string, content: string) =>
      keep.includes(id) ? content : '',
    )
    .replace(/\n{3,}/g, '\n\n');
}
