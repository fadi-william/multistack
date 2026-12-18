import { getTracks, source } from '@/lib/source';
import {
  DocsBody,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import { notFound } from 'next/navigation';
import { getMDXComponents } from '@/components/mdx';
import type { Metadata } from 'next';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { getPageImageUrl, gitConfig } from '@/lib/shared';
import { LangBar } from '@/components/lang-bar';
import { ExportSkill } from '@/components/export-skill';

export default async function Page(props: PageProps<'/docs/[[...slug]]'>) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const { body: MDX, toc } = await page.data.load();
  const raw = await page.data.getText('raw');
  const hasCode = raw.includes('<CodeTabs>');
  const markdownUrl = `/llms.mdx${page.url}.md`;
  const [track, ...rest] = page.slugs;
  const slug = rest.join('/');

  return (
    <DocsPage toc={toc} full={page.data.full}>
      <DocsTitle className="ms-title">{page.data.title}</DocsTitle>
      <div className="flex flex-row flex-wrap items-center gap-2 border-b pb-6">
        {track && slug && (
          <ExportSkill
            page={{
              track,
              slug,
              title: page.data.title,
              description: page.data.description ?? '',
              url: page.url,
            }}
            tracks={getTracks()}
          />
        )}
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover
          markdownUrl={markdownUrl}
          githubUrl={`https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/content/docs/${encodeURI(page.path)}`}
        />
      </div>
      {hasCode && (
        <div className="z-10 -mx-1 bg-fd-background/90 px-1 py-2 backdrop-blur-sm md:sticky md:top-(--fd-docs-row-3)">
          <LangBar />
        </div>
      )}
      <DocsBody>
        <MDX
          components={getMDXComponents({
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: PageProps<'/docs/[[...slug]]'>): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    alternates: { canonical: page.url },
    openGraph: {
      images: getPageImageUrl(page).url,
    },
  };
}
