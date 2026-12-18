'use client';
import {
  Children,
  isValidElement,
  useId,
  useRef,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import { getLanguage, type LanguageId } from '@/lib/languages';
import { setLangPrefs, useLangPrefs } from './lang-store';
import { cn } from '@/lib/cn';

interface CodeTabProps {
  lang: LanguageId;
  children?: ReactNode;
}

/** One language's variant inside `<CodeTabs>`. Rendered by its parent. */
export function CodeTab({ children }: CodeTabProps) {
  return <>{children}</>;
}

export function LangDot({ id, className }: { id: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn('inline-block size-2 shrink-0 rounded-[2px]', className)}
      style={{ background: getLanguage(id)?.color }}
    />
  );
}

/**
 * Language tabs that stay in sync across the whole site: picking Kotlin here
 * switches every other example too, and the choice is remembered.
 */
export function CodeTabs({ children }: { children: ReactNode }) {
  const prefs = useLangPrefs();
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const tabs = Children.toArray(children).filter(
    (c): c is ReactElement<CodeTabProps> => isValidElement<CodeTabProps>(c) && 'lang' in (c.props as object),
  );
  if (tabs.length === 0) return null;

  const ids = tabs.map((t) => t.props.lang);
  const active = ids.includes(prefs.lang) ? prefs.lang : ids[0];

  // Switching languages changes the height of every example above this one;
  // keep the tab the reader clicked under their pointer.
  function select(lang: LanguageId) {
    const before = rootRef.current?.getBoundingClientRect().top;
    setLangPrefs({ lang });
    requestAnimationFrame(() => {
      const after = rootRef.current?.getBoundingClientRect().top;
      if (before !== undefined && after !== undefined && Math.abs(after - before) > 1) {
        window.scrollBy({ top: after - before, behavior: 'instant' });
      }
    });
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const i = ids.indexOf(active);
    let next = -1;
    if (e.key === 'ArrowRight') next = (i + 1) % ids.length;
    else if (e.key === 'ArrowLeft') next = (i - 1 + ids.length) % ids.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = ids.length - 1;
    if (next < 0) return;
    e.preventDefault();
    select(ids[next]);
    document.getElementById(`${baseId}-tab-${ids[next]}`)?.focus();
  }

  if (prefs.mode === 'compare') {
    const left = active;
    const right = ids.includes(prefs.other) && prefs.other !== left ? prefs.other : ids.find((id) => id !== left);
    const shown = right ? [left, right] : [left];
    return (
      <div ref={rootRef} className="my-6 grid gap-3 md:grid-cols-2">
        {shown.map((id) => {
          const tab = tabs[ids.indexOf(id)];
          return (
            <div key={id} className="ms-codetab min-w-0 overflow-hidden rounded-xl border bg-fd-card">
              <div className="flex items-center gap-2 border-b px-4 py-2.5 text-sm font-medium">
                <LangDot id={id} />
                {getLanguage(id)?.label}
              </div>
              <div className="ms-codetab-panel px-4 py-1">{tab.props.children}</div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={rootRef} className="ms-codetab my-6 overflow-hidden rounded-xl border bg-fd-card">
      <div
        role="tablist"
        aria-label="Language"
        onKeyDown={onKeyDown}
        className="ms-noscroll grid grid-cols-3 gap-1 border-b p-1.5 sm:flex sm:overflow-x-auto"
      >
        {ids.map((id) => {
          const selected = id === active;
          return (
            <button
              key={id}
              id={`${baseId}-tab-${id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(id)}
              className={cn(
                'inline-flex min-h-9 shrink-0 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors sm:justify-start',
                selected
                  ? 'bg-fd-primary/10 text-fd-primary'
                  : 'text-fd-muted-foreground hover:bg-fd-muted hover:text-fd-foreground',
              )}
            >
              <LangDot id={id} />
              {getLanguage(id)?.label ?? id}
            </button>
          );
        })}
      </div>
      {tabs.map((tab) => {
        const id = tab.props.lang;
        return (
          <div
            key={id}
            id={`${baseId}-panel-${id}`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${id}`}
            hidden={id !== active}
            className="ms-codetab-panel px-4 py-1"
          >
            {tab.props.children}
          </div>
        );
      })}
    </div>
  );
}
