import { llms, loader } from 'fumadocs-core/source';
import { docsRoute } from './shared';
import { defineDocs } from 'fumadocs-mdx/macro';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema,
  },
  meta: {
    schema: metaSchema,
  },
});

export const source = loader(docs.toFumadocsSource(), {
  baseUrl: docsRoute,
  plugins: [],
});

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText('processed')}`,
  renderUrl: (item) => (/^\/.*\.(md|txt)$/.test(item.url) ? `/llms.mdx${item.url}` : item.url),
});

export interface TrackInfo {
  slug: string;
  title: string;
  pages: { slug: string; title: string; url: string }[];
}

/** The five learning tracks, in sidebar order. */
export function getTracks(): TrackInfo[] {
  const tree = source.getPageTree();
  const tracks: TrackInfo[] = [];
  for (const node of tree.children) {
    if (node.type !== 'folder') continue;
    const pages: TrackInfo['pages'] = [];
    for (const child of node.children) {
      if (child.type !== 'page') continue;
      pages.push({ slug: child.url.split('/').filter(Boolean).pop()!, title: String(child.name), url: child.url });
    }
    const first = pages[0]?.url.split('/').filter(Boolean) ?? [];
    tracks.push({ slug: first[1] ?? '', title: String(node.name), pages });
  }
  return tracks;
}
