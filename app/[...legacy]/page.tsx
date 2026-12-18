import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import redirects from '@/lib/legacy-redirects.json';

/**
 * The MkDocs site served pages at /1_basics/variable_declaration/ and so on.
 * GitHub Pages has no server-side redirects, so each old URL gets a tiny page
 * that forwards to its new home.
 */
const table = redirects as Record<string, string>;

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(table).map((path) => ({ legacy: path.split('/') }));
}

export async function generateMetadata(props: PageProps<'/[...legacy]'>): Promise<Metadata> {
  const { legacy } = await props.params;
  const target = table[legacy.join('/')];
  return { title: 'Moved', robots: { index: false }, alternates: target ? { canonical: target } : undefined };
}

export default async function LegacyRedirect(props: PageProps<'/[...legacy]'>) {
  const { legacy } = await props.params;
  const target = table[legacy.join('/')];
  if (!target) notFound();

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <p className="text-fd-muted-foreground">This page has moved.</p>
      <Link href={target} className="font-medium text-fd-primary underline">
        Continue to the new page
      </Link>
    </main>
  );
}
