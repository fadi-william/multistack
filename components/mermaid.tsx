'use client';
import { useEffect, useId, useState } from 'react';
import { useTheme } from 'next-themes';

/**
 * Pastel node fills come from the original diagrams; give their labels a dark
 * colour so they stay readable on the dark theme too.
 */
function withReadableLabels(chart: string) {
  return chart.replace(/^(\s*style\s+\S+\s+)(.*)$/gm, (line, head: string, rules: string) =>
    /(^|,)\s*color\s*:/.test(rules) ? line : `${head}${rules},color:#1c1726`,
  );
}

export function Mermaid({ chart }: { chart: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const { resolvedTheme } = useTheme();
  const [svg, setSvg] = useState<string>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const { default: mermaid } = await import('mermaid');
        const dark = resolvedTheme === 'dark';
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          fontFamily: 'var(--font-sans), ui-sans-serif, system-ui, sans-serif',
          theme: 'base',
          themeVariables: dark
            ? {
                darkMode: true,
                background: 'transparent',
                primaryColor: '#2a2340',
                primaryTextColor: '#ece8f6',
                primaryBorderColor: '#7c6aa8',
                lineColor: '#a99bd0',
                secondaryColor: '#221c33',
                tertiaryColor: '#1a1626',
                clusterBkg: '#1f1a2e',
                edgeLabelBackground: '#1a1626',
              }
            : {
                background: 'transparent',
                primaryColor: '#f1ecfc',
                primaryTextColor: '#1c1726',
                primaryBorderColor: '#a78bfa',
                lineColor: '#6b5f86',
                secondaryColor: '#f7f4fd',
                tertiaryColor: '#ffffff',
                clusterBkg: '#faf8ff',
                edgeLabelBackground: '#ffffff',
              },
        });
        const { svg } = await mermaid.render(`mermaid-${id}`, withReadableLabels(chart));
        if (!cancelled) {
          setSvg(svg);
          setFailed(false);
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [chart, id, resolvedTheme]);

  if (failed) {
    return (
      <pre className="my-6 overflow-x-auto rounded-xl border bg-fd-card p-4 text-sm">
        <code>{chart}</code>
      </pre>
    );
  }

  return (
    <div className="not-prose my-6 overflow-x-auto rounded-xl border bg-fd-card p-4">
      {svg ? (
        <div
          className="ms-mermaid flex justify-center [&_svg]:h-auto [&_svg]:max-h-[30rem] [&_svg]:max-w-full"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <div aria-hidden className="h-48 animate-pulse rounded-lg bg-fd-muted motion-reduce:animate-none" />
      )}
    </div>
  );
}
