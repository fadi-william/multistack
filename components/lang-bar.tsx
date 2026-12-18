'use client';
import { languages, type LanguageId } from '@/lib/languages';
import { setLangPrefs, useLangPrefs } from './lang-store';
import { cn } from '@/lib/cn';

function LangSelect({
  label,
  value,
  onChange,
  exclude,
}: {
  label: string;
  value: LanguageId;
  onChange: (id: LanguageId) => void;
  exclude?: LanguageId;
}) {
  return (
    <label className="inline-flex items-center gap-2 text-sm text-fd-muted-foreground">
      <span>{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as LanguageId)}
        className="min-h-9 rounded-lg border bg-fd-background px-2 text-sm font-medium text-fd-foreground focus-visible:outline-2 focus-visible:outline-fd-ring"
      >
        {languages
          .filter((l) => l.id !== exclude)
          .map((l) => (
            <option key={l.id} value={l.id}>
              {l.label}
            </option>
          ))}
      </select>
    </label>
  );
}

/** Page-level control for the reader's language and tabs/compare view. */
export function LangBar() {
  const prefs = useLangPrefs();
  const segment = (on: boolean) =>
    cn(
      'min-h-8 rounded-md px-3 text-sm font-medium transition-colors',
      on ? 'bg-fd-background text-fd-foreground shadow-sm' : 'text-fd-muted-foreground hover:text-fd-foreground',
    );

  return (
    <div className="not-prose flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-fd-card px-3.5 py-2.5">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <LangSelect label="Reading" value={prefs.lang} onChange={(lang) => setLangPrefs({ lang })} />
        {prefs.mode === 'compare' && (
          <LangSelect
            label="next to"
            value={prefs.other}
            exclude={prefs.lang}
            onChange={(other) => setLangPrefs({ other })}
          />
        )}
      </div>
      <div role="group" aria-label="View mode" className="flex gap-1 rounded-lg bg-fd-muted p-1">
        <button
          type="button"
          aria-pressed={prefs.mode === 'tabs'}
          className={segment(prefs.mode === 'tabs')}
          onClick={() => setLangPrefs({ mode: 'tabs' })}
        >
          Tabs
        </button>
        <button
          type="button"
          aria-pressed={prefs.mode === 'compare'}
          className={segment(prefs.mode === 'compare')}
          onClick={() => setLangPrefs({ mode: 'compare' })}
        >
          Compare two
        </button>
      </div>
    </div>
  );
}
