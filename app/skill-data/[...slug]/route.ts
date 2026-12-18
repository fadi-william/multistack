import { source } from '@/lib/source';
import { toSkillMarkdown } from '@/lib/skill-markdown';

export const revalidate = false;
export const dynamicParams = false;

/** Per-page Markdown, with language markers, for the "Export as skill" dialog. */
export async function GET(_req: Request, { params }: RouteContext<'/skill-data/[...slug]'>) {
  const { slug } = await params;
  const slugs = [...slug];
  slugs[slugs.length - 1] = slugs[slugs.length - 1].replace(/\.json$/, '');
  const page = source.getPage(slugs);
  if (!page) return new Response(null, { status: 404 });

  return Response.json({
    title: page.data.title,
    description: page.data.description ?? '',
    url: page.url,
    markdown: toSkillMarkdown(await page.data.getText('raw')),
  });
}

export function generateStaticParams() {
  return source
    .getPages()
    .filter((page) => page.slugs.length >= 2)
    .map((page) => ({ slug: [...page.slugs.slice(0, -1), `${page.slugs.at(-1)}.json`] }));
}
