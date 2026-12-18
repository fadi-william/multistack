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

export interface TrackPage {
  /** Path inside the track, e.g. `variable-declaration` or `creational/singleton`. */
  path: string;
  title: string;
  url: string;
  /** True for a folder's overview page (e.g. Design Patterns › Creational). */
  isIndex: boolean;
}

export interface TrackInfo {
  slug: string;
  title: string;
  /** Every page in the track, depth-first in sidebar order. */
  pages: TrackPage[];
}

type TreeNode = ReturnType<typeof source.getPageTree>['children'][number];

function pathOf(url: string) {
  return url.split('/').filter(Boolean).slice(2).join('/');
}

function collect(nodes: TreeNode[], out: TrackPage[]) {
  for (const node of nodes) {
    if (node.type === 'page') {
      out.push({ path: pathOf(node.url), title: String(node.name), url: node.url, isIndex: false });
    } else if (node.type === 'folder') {
      if (node.index) {
        out.push({ path: pathOf(node.index.url), title: String(node.name), url: node.index.url, isIndex: true });
      }
      collect(node.children, out);
    }
  }
}

/** The five learning tracks, in sidebar order. */
export function getTracks(): TrackInfo[] {
  const tree = source.getPageTree();
  const tracks: TrackInfo[] = [];
  for (const node of tree.children) {
    if (node.type !== 'folder') continue;
    const pages: TrackPage[] = [];
    collect(node.children, pages);
    const slug = pages[0]?.url.split('/').filter(Boolean)[1] ?? '';
    tracks.push({ slug, title: String(node.name), pages });
  }
  return tracks;
}
