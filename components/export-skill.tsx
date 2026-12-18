'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Download, PackageOpen, X } from 'lucide-react';
import { languages, type LanguageId } from '@/lib/languages';
import { filterLanguages } from '@/lib/skill-markdown';
import { siteUrl } from '@/lib/shared';
import type { TrackInfo } from '@/lib/source';
import { useLangPrefs } from './lang-store';
import { LangDot } from './code-tabs';
import { cn } from '@/lib/cn';

type Scope = 'page' | 'track' | 'all';

interface PageData {
  title: string;
  description: string;
  url: string;
  markdown: string;
}

export interface ExportSkillProps {
  /** `slug` is the page's path inside its track, e.g. `creational/singleton`. */
  page: { track: string; slug: string; title: string; description: string; url: string };
  tracks: TrackInfo[];
}

const cache = new Map<string, Promise<PageData>>();

function loadPage(track: string, slug: string): Promise<PageData> {
  const key = `${track}/${slug}`;
  let p = cache.get(key);
  if (!p) {
    p = fetch(`/skill-data/${key}.json`).then((r) => {
      if (!r.ok) throw new Error(`Could not load ${key}`);
      return r.json() as Promise<PageData>;
    });
    p.catch(() => cache.delete(key));
    cache.set(key, p);
  }
  return p;
}

function listLabels(ids: LanguageId[]) {
  const names = languages.filter((l) => ids.includes(l.id)).map((l) => l.label);
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0];
}

/** Nested pages (e.g. a pattern inside its category) are indented under their parent. */
function indent(path: string) {
  return '  '.repeat(path.split('/').length - 1);
}

function frontmatter(name: string, description: string) {
  return `---\nname: ${name}\ndescription: ${JSON.stringify(description.slice(0, 1024))}\n---\n`;
}

function referenceFile(data: PageData, langs: LanguageId[]) {
  return `# ${data.title}\n\n${filterLanguages(data.markdown, langs).trim()}\n\nSource: ${siteUrl}${data.url}\n`;
}

export function ExportSkill({ page, tracks }: ExportSkillProps) {
  const prefs = useLangPrefs();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [scope, setScope] = useState<Scope>('page');
  const [langs, setLangs] = useState<LanguageId[]>([]);
  const [pageData, setPageData] = useState<PageData>();
  const [status, setStatus] = useState<'idle' | 'working' | 'copied' | 'error'>('idle');

  const track = tracks.find((t) => t.slug === page.track) ?? tracks[0];
  const totalPages = tracks.reduce((n, t) => n + t.pages.length, 0);
  const picked = languages.map((l) => l.id).filter((id) => langs.includes(id));
  const langList = listLabels(picked);

  function open() {
    setLangs(prefs.mode === 'compare' ? [prefs.lang, prefs.other] : [prefs.lang]);
    setStatus('idle');
    dialogRef.current?.showModal();
    loadPage(page.track, page.slug).then(setPageData, () => setStatus('error'));
  }

  const skill = useMemo(() => {
    if (scope === 'page') {
      const name = `multistack-${page.track}-${page.slug.replace(/\//g, '-')}`.slice(0, 64).replace(/-+$/, '');
      const description = `${page.title} in ${langList}, side by side. ${page.description} Use when writing, reviewing or translating ${page.title.toLowerCase()} code between these languages.`;
      const body = pageData ? referenceFile(pageData, picked) : `# ${page.title}\n\nLoading…\n`;
      return { name, files: `${name}.zip · SKILL.md`, skillMd: frontmatter(name, description) + '\n' + body };
    }
    if (scope === 'track') {
      const name = `multistack-${track.slug}`;
      const description = `${track.title} in ${langList}: ${track.pages.filter((p) => !p.isIndex).map((p) => p.title.toLowerCase()).join(', ')}. Use when writing, reviewing or translating ${track.title.toLowerCase()} code between these languages.`;
      const index = track.pages.map((p) => `${indent(p.path)}- [${p.title}](reference/${p.path}.md)`).join('\n');
      const body = `# Multistack · ${track.title}\n\nCross-language reference for ${langList}. Each file explains one topic and shows the equivalent code in every language listed. Open only the file you need.\n\n${index}\n`;
      return {
        name,
        files: `${name}.zip · SKILL.md + ${track.pages.length} reference files`,
        skillMd: frontmatter(name, description) + '\n' + body,
      };
    }
    const name = 'multistack';
    const description = `Cross-language programming reference for ${langList}: basics, object-oriented programming, data structures and algorithms, design patterns and concurrency. Use when writing, reviewing or translating code between these languages.`;
    const index = tracks
      .map((t) => `## ${t.title}\n\n${t.pages.map((p) => `${indent(p.path)}- [${p.title}](reference/${t.slug}/${p.path}.md)`).join('\n')}`)
      .join('\n\n');
    const body = `# Multistack\n\nCross-language reference for ${langList}. Each file explains one topic and shows the equivalent code in every language listed. Open only the file you need.\n\n${index}\n`;
    return {
      name,
      files: `${name}.zip · SKILL.md + ${totalPages} reference files`,
      skillMd: frontmatter(name, description) + '\n' + body,
    };
  }, [scope, page, pageData, picked, langList, track, tracks, totalPages]);

  async function download() {
    setStatus('working');
    try {
      const { default: JSZip } = await import('jszip');
      const zip = new JSZip();
      const folder = zip.folder(skill.name)!;
      folder.file('SKILL.md', skill.skillMd);
      if (scope !== 'page') {
        const targets =
          scope === 'track'
            ? track.pages.map((p) => ({ track: track.slug, page: p.path, path: `reference/${p.path}.md` }))
            : tracks.flatMap((t) =>
                t.pages.map((p) => ({ track: t.slug, page: p.path, path: `reference/${t.slug}/${p.path}.md` })),
              );
        const loaded = await Promise.all(targets.map((t) => loadPage(t.track, t.page)));
        loaded.forEach((data, i) => folder.file(targets[i].path, referenceFile(data, picked)));
      }
      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${skill.name}.zip`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      setStatus('idle');
    } catch {
      setStatus('error');
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(skill.skillMd);
      setStatus('copied');
    } catch {
      setStatus('error');
    }
  }

  useEffect(() => {
    if (status !== 'copied') return;
    const t = setTimeout(() => setStatus('idle'), 2000);
    return () => clearTimeout(t);
  }, [status]);

  function toggle(id: LanguageId) {
    setLangs((cur) => (cur.includes(id) ? (cur.length > 1 ? cur.filter((x) => x !== id) : cur) : [...cur, id]));
  }

  const scopes: { id: Scope; label: string; sub: string }[] = [
    { id: 'page', label: 'This page', sub: page.title },
    { id: 'track', label: `${track.title} track`, sub: `${track.pages.length} pages` },
    { id: 'all', label: 'All of Multistack', sub: `${totalPages} pages, ${tracks.length} tracks` },
  ];

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="inline-flex min-h-8 items-center gap-2 rounded-lg border border-fd-primary/30 bg-fd-primary/10 px-3 text-sm font-medium text-fd-primary transition-colors hover:bg-fd-primary/15"
      >
        <PackageOpen className="size-4" aria-hidden />
        Export as skill
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby="export-skill-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current.close();
        }}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[min(44rem,calc(100vw-1rem))] overflow-y-auto rounded-2xl border bg-fd-popover p-0 text-fd-popover-foreground shadow-2xl backdrop:bg-black/50"
      >
        <div className="p-5 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="export-skill-title" className="font-heading text-xl font-semibold">
                Export as Agent Skill
              </h2>
              <p className="mt-1 text-sm text-fd-muted-foreground">
                A SKILL.md folder that Claude and other agents load when they need it.
              </p>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={() => dialogRef.current?.close()}
              className="grid size-10 shrink-0 place-items-center rounded-lg border text-fd-muted-foreground hover:bg-fd-accent hover:text-fd-accent-foreground"
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>

          <h3 className="mt-6 mb-2 text-sm font-semibold">What to include</h3>
          <div className="grid gap-2 sm:grid-cols-3">
            {scopes.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={scope === s.id}
                onClick={() => setScope(s.id)}
                className={cn(
                  'flex min-h-16 flex-col items-start justify-center gap-0.5 rounded-xl border px-3.5 py-2.5 text-left transition-colors',
                  scope === s.id ? 'border-fd-primary bg-fd-primary/10 ring-1 ring-fd-primary' : 'hover:bg-fd-accent',
                )}
              >
                <span className="text-sm font-semibold">{s.label}</span>
                <span className="text-xs text-fd-muted-foreground">{s.sub}</span>
              </button>
            ))}
          </div>

          <h3 className="mt-5 mb-2 text-sm font-semibold">Languages</h3>
          <div className="flex flex-wrap gap-2">
            {languages.map((l) => {
              const on = langs.includes(l.id);
              return (
                <button
                  key={l.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(l.id)}
                  className={cn(
                    'inline-flex min-h-10 items-center gap-2 rounded-full border px-3.5 text-sm font-medium transition-colors',
                    on ? 'border-fd-primary bg-fd-primary/10 text-fd-primary' : 'text-fd-muted-foreground hover:bg-fd-accent',
                  )}
                >
                  <LangDot id={l.id} />
                  {l.label}
                  {on && <Check className="size-3.5" aria-hidden />}
                </button>
              );
            })}
          </div>

          <div className="mt-5 mb-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="text-sm font-semibold">Preview</h3>
            <span className="font-mono text-xs break-words text-fd-muted-foreground">{skill.files}</span>
          </div>
          <pre className="max-h-64 overflow-auto rounded-xl border bg-fd-muted p-4 font-mono text-xs leading-relaxed break-words whitespace-pre-wrap">
            {skill.skillMd}
          </pre>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={download}
              disabled={status === 'working' || (scope === 'page' && !pageData)}
              className="inline-flex min-h-11 grow items-center justify-center gap-2 rounded-xl bg-fd-primary px-5 text-sm font-semibold whitespace-nowrap text-fd-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60 sm:grow-0"
            >
              <Download className="size-4" aria-hidden />
              {status === 'working' ? 'Preparing…' : 'Download .zip'}
            </button>
            <button
              type="button"
              onClick={copy}
              className="inline-flex min-h-11 grow items-center justify-center gap-2 rounded-xl border px-5 text-sm font-semibold whitespace-nowrap hover:bg-fd-accent sm:grow-0"
            >
              {status === 'copied' ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
              {status === 'copied' ? 'Copied' : 'Copy SKILL.md'}
            </button>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-fd-muted-foreground" aria-live="polite">
            {status === 'error'
              ? 'Something went wrong while preparing the skill. Check your connection and try again.'
              : 'Unzip into ~/.claude/skills/ for Claude Code, or upload the .zip under Skills in Claude’s settings.'}
          </p>
        </div>
      </dialog>
    </>
  );
}
