'use client';
import { Select } from '@base-ui/react/select';
import { Check, ChevronDown } from 'lucide-react';
import { languages, type LanguageId } from '@/lib/languages';
import { LangDot } from './code-tabs';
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
  const options = languages.filter((l) => l.id !== exclude);
  return (
    <div className="inline-flex items-center gap-2">
      <Select.Root<LanguageId>
        value={value}
        onValueChange={(next) => next && onChange(next)}
        items={options.map((l) => ({ value: l.id, label: l.label }))}
      >
        <Select.Label className="text-sm text-fd-muted-foreground max-sm:min-w-16">{label}</Select.Label>
        <Select.Trigger className="group inline-flex min-h-9 min-w-36 items-center gap-2 rounded-lg border bg-fd-background px-3 text-sm font-medium text-fd-foreground shadow-xs transition-colors outline-none hover:bg-fd-accent/60 focus-visible:ring-2 focus-visible:ring-fd-ring data-[popup-open]:bg-fd-accent/60">
          <LangDot id={value} />
          <Select.Value className="flex-1 text-start" />
          <Select.Icon>
            <ChevronDown
              aria-hidden
              className="size-4 text-fd-muted-foreground transition-transform group-data-[popup-open]:rotate-180"
            />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner sideOffset={6} align="start" alignItemWithTrigger={false} className="z-50 outline-none">
            <Select.Popup className="min-w-(--anchor-width) origin-(--transform-origin) rounded-xl border bg-fd-popover p-1 text-fd-popover-foreground shadow-lg transition-[opacity,transform] duration-150 outline-none data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0">
              {options.map((l) => (
                <Select.Item
                  key={l.id}
                  value={l.id}
                  className="flex min-h-9 cursor-default items-center gap-2.5 rounded-lg py-1.5 ps-2.5 pe-2 text-sm outline-none select-none data-[highlighted]:bg-fd-accent data-[highlighted]:text-fd-accent-foreground data-[selected]:font-semibold"
                >
                  <LangDot id={l.id} />
                  <Select.ItemText className="flex-1">{l.label}</Select.ItemText>
                  <Select.ItemIndicator>
                    <Check aria-hidden className="size-4 text-fd-primary" />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </div>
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
