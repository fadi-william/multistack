import Link from 'next/link';
import { ArrowRight, Columns2, Download, ListChecks, Search } from 'lucide-react';
import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';
import { CodeTab, CodeTabs, LangDot } from '@/components/code-tabs';
import { languages } from '@/lib/languages';
import { getTracks } from '@/lib/source';
import { githubUrl } from '@/lib/shared';
import { cn } from '@/lib/cn';

const heroCode = [
  { lang: 'java', code: 'static String greet(String name) {\n    return "Hello, " + name + "!";\n}\n\nSystem.out.println(greet("Fadi"));\n// Hello, Fadi!' },
  { lang: 'kotlin', code: 'fun greet(name: String): String =\n    "Hello, $name!"\n\nprintln(greet("Fadi"))\n// Hello, Fadi!' },
  { lang: 'typescript', code: 'function greet(name: string): string {\n  return `Hello, ${name}!`;\n}\n\nconsole.log(greet("Fadi"));\n// Hello, Fadi!' },
  { lang: 'dart', code: 'String greet(String name) =>\n    "Hello, $name!";\n\nprint(greet("Fadi"));\n// Hello, Fadi!' },
  { lang: 'swift', code: 'func greet(_ name: String) -> String {\n    return "Hello, \\(name)!"\n}\n\nprint(greet("Fadi"))\n// Hello, Fadi!' },
  { lang: 'python', code: 'def greet(name: str) -> str:\n    return f"Hello, {name}!"\n\nprint(greet("Fadi"))\n# Hello, Fadi!' },
] as const;

const trackBlurbs: Record<string, string> = {
  basics: 'Variables, the type system, operators, control flow and functions.',
  oop: 'Classes, inheritance, interfaces, polymorphism and equality.',
  'data-structures': 'From Big O and arrays to graphs, dynamic programming, sorting and searching.',
  'design-patterns': 'Creational, structural and behavioral patterns with full implementations.',
  concurrency: 'Threads, synchronization, concurrent collections and async programming.',
};

const features = [
  {
    icon: Columns2,
    title: 'Compare side by side',
    text: 'Put two languages next to each other, which helps most when you know one and are learning the other.',
  },
  {
    icon: ListChecks,
    title: 'Pick once, stay there',
    text: 'Choosing Kotlin switches every example on every page, and the site remembers it next visit.',
  },
  {
    icon: Search,
    title: 'Instant search',
    text: 'Press ⌘K and type “immutable” or “binary search” to search every topic, code included.',
  },
  {
    icon: Download,
    title: 'Export as a skill',
    text: 'Turn any page or track into a SKILL.md your AI assistant can use, limited to your languages.',
  },
];

const skillPreview: [string, string, string?, string?][] = [
  ['multistack-basics/', 'text-[#9c95b3]'],
  ['├─ SKILL.md', 'text-[#9c95b3]'],
  ['└─ reference/', 'text-[#9c95b3]'],
  ['   ├─ variable-declaration.md', 'text-[#9c95b3]'],
  ['   └─ …5 more', 'text-[#9c95b3]'],
  ['', ''],
  ['---', 'text-[#c4a7ff]'],
  ['name: ', 'text-[#7dd3fc]', 'multistack-basics', 'text-[#e7e3f3]'],
  [
    'description: ',
    'text-[#7dd3fc]',
    'Basics in Kotlin and Swift: variables, types, operators, control flow and functions. Use when writing or translating basic code between them.',
    'text-[#9fe3b8]',
  ],
  ['---', 'text-[#c4a7ff]'],
];

export default function HomePage() {
  const tracks = getTracks();
  const pageCount = tracks.reduce((n, t) => n + t.pages.filter((p) => !p.isIndex).length, 0);

  return (
    <main className="flex-1">
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-14 pb-12 sm:px-6 md:pt-24 md:pb-16 lg:grid-cols-2 lg:gap-14">
        <div className="min-w-0">
          <p className="inline-flex rounded-full bg-fd-primary/10 px-3 py-1.5 text-[13px] font-semibold text-fd-primary">
            Free reference · {languages.length} languages · {pageCount} topics
          </p>
          <h1 className="font-heading mt-5 text-[2.6rem] leading-[1.05] font-bold tracking-tight sm:text-6xl">
            Learn a concept once.
            <br />
            <span className="text-fd-primary">Write it in any language.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-fd-muted-foreground">
            Multistack shows the same idea side by side in Java, Kotlin, TypeScript, Dart, Swift and Python, from
            variables to design patterns and concurrency. Spend less time memorizing syntax and more time building.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/docs/basics/variable-declaration"
              className="inline-flex min-h-12 grow items-center justify-center gap-2 rounded-xl bg-fd-primary px-6 font-semibold text-fd-primary-foreground transition-opacity hover:opacity-90 sm:grow-0"
            >
              Start with the basics
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="#topics"
              className="inline-flex min-h-12 grow items-center justify-center rounded-xl border bg-fd-card px-6 font-semibold transition-colors hover:bg-fd-accent sm:grow-0"
            >
              Browse topics
            </Link>
          </div>
        </div>

        <div className="min-w-0">
          <div className="rounded-xl shadow-[0_30px_60px_-30px_rgba(49,20,110,0.45)] [&_.ms-codetab]:my-0">
            <CodeTabs>
            {heroCode.map(({ lang, code }) => (
              <CodeTab key={lang} lang={lang}>
                <ServerCodeBlock code={code} lang={lang} codeblock={{ allowCopy: false }} />
              </CodeTab>
            ))}
            </CodeTabs>
          </div>
          <p className="mt-3 px-1 text-sm text-pretty text-fd-muted-foreground lg:text-center">
            Pick a language once. Every page follows.
          </p>
        </div>
      </section>

      <section aria-label="Languages" className="border-y bg-fd-card">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 py-6 sm:px-6">
          <span className="w-full text-sm font-semibold tracking-wider text-fd-muted-foreground uppercase md:w-auto">
            Every example in
          </span>
          <ul className="grid w-full grid-cols-3 gap-x-4 gap-y-3 md:flex md:w-auto md:flex-1 md:justify-between md:ps-8">
            {languages.map((l) => (
              <li key={l.id} className="font-heading flex items-center gap-2.5 text-base font-semibold sm:text-lg">
                <LangDot id={l.id} className="size-3" />
                {l.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="topics" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-20 pb-8 sm:px-6">
        <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          Five tracks, fundamentals to advanced
        </h2>
        <p className="mt-2 text-fd-muted-foreground">Follow them in order or jump straight to what you need today.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {tracks.map((t, i) => (
            <Link
              key={t.slug}
              href={t.pages[0]?.url ?? '/docs'}
              className={cn(
                'group flex flex-col gap-3 rounded-2xl border bg-fd-card p-6 transition-colors hover:border-fd-primary/50',
                i < 2 ? 'lg:col-span-3' : 'lg:col-span-2',
                i === tracks.length - 1 && 'sm:max-lg:col-span-2',
              )}
            >
              <span className="flex items-center justify-between text-sm">
                <span className="font-mono font-medium text-fd-primary">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-fd-muted-foreground">{t.pages.filter((p) => !p.isIndex).length} pages</span>
              </span>
              <span className="font-heading text-2xl font-semibold group-hover:text-fd-primary">{t.title}</span>
              <span className="leading-relaxed text-fd-muted-foreground">{trackBlurbs[t.slug]}</span>
              <span className="mt-auto border-t pt-3 text-sm text-fd-muted-foreground">
                {t.pages
                  .filter((p) => !p.isIndex && p.path !== 'introduction')
                  .slice(0, 5)
                  .map((p) => p.title)
                  .join(' · ')}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6">
        <div className="grid items-center gap-8 rounded-3xl border border-fd-primary/20 bg-fd-primary/[0.07] p-6 sm:p-9 lg:grid-cols-2 lg:gap-10">
          <div>
            <p className="text-sm font-semibold tracking-wider text-fd-primary uppercase">New · Agent Skills</p>
            <h2 className="font-heading mt-2.5 text-3xl font-bold tracking-tight">
              Take any page into your AI assistant
            </h2>
            <p className="mt-3 leading-relaxed text-fd-muted-foreground">
              Export a page, a whole track or all of Multistack as an Agent Skill: a SKILL.md folder that Claude and
              other agents load when they need it. Keep only the languages you use, so your assistant writes
              idiomatic code for your stack.
            </p>
            <Link
              href="/docs/basics/variable-declaration"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl border border-fd-primary/30 bg-fd-card px-4 font-semibold text-fd-primary transition-colors hover:bg-fd-accent"
            >
              <Download className="size-4" aria-hidden />
              Try it on a page
            </Link>
          </div>
          <div
            aria-label="Example skill folder"
            role="img"
            className="min-w-0 rounded-2xl bg-[#16131f] p-5 font-mono text-[13px] leading-relaxed text-[#e7e3f3]"
          >
            {skillPreview.map(([k, kc, v, vc], i) => (
              <div key={i} className="min-h-[1.6em] break-words whitespace-pre-wrap">
                <span className={kc}>{k}</span>
                {v && <span className={vc}>{v}</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-10 pb-24 sm:px-6">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex flex-col gap-2">
              <Icon className="size-7 text-fd-primary" aria-hidden />
              <h3 className="font-heading mt-1 text-xl font-semibold">{title}</h3>
              <p className="leading-relaxed text-fd-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t bg-fd-card">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-8 gap-y-3 px-5 py-7 text-sm text-fd-muted-foreground sm:px-6">
          <p>
            © {new Date().getFullYear()} Fadi William Ghali Abdelmessih · Content licensed{' '}
            <a href="https://creativecommons.org/licenses/by/4.0/" className="text-fd-primary underline">
              CC BY 4.0
            </a>
          </p>
          <p className="flex gap-5">
            <a href={githubUrl} className="text-fd-primary underline">
              GitHub
            </a>
            <a href={`${githubUrl}/issues`} className="text-fd-primary underline">
              Report an issue
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
