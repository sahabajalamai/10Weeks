'use client';

import { useEffect, useId, useState } from 'react';
import mermaid from 'mermaid';
import { useDocsTheme } from '@/hooks/use-docs-theme';

const lightTheme = {
  primaryColor: '#eef2ff',
  primaryTextColor: '#1f2937',
  primaryBorderColor: '#c7d2fe',
  lineColor: '#6366f1',
  secondaryColor: '#f9fafb',
  tertiaryColor: '#f3f4f6',
  noteBkgColor: '#fef3c7',
  noteTextColor: '#78350f',
  mainBkg: '#ffffff',
  edgeLabelBackground: '#ffffff',
};

const darkTheme = {
  primaryColor: '#312e81',
  primaryTextColor: '#e0e7ff',
  primaryBorderColor: '#6366f1',
  lineColor: '#818cf8',
  secondaryColor: '#1f2937',
  tertiaryColor: '#111827',
  noteBkgColor: '#1f2937',
  noteTextColor: '#e0e7ff',
  mainBkg: '#0c0d10',
  edgeLabelBackground: '#0c0d10',
};

let appliedTheme: 'light' | 'dark' | null = null;

function ensureMermaidConfigured(theme: 'light' | 'dark') {
  if (appliedTheme === theme) return;
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'strict',
    theme: 'base',
    themeVariables: theme === 'dark' ? darkTheme : lightTheme,
  });
  appliedTheme = theme;
}

export default function MermaidBlock({ chart }: { chart: string }) {
  const { theme } = useDocsTheme();
  const [svg, setSvg] = useState('');
  const [error, setError] = useState('');
  const id = useId().replace(/:/g, '-');

  useEffect(() => {
    let mounted = true;
    ensureMermaidConfigured(theme);

    (async () => {
      try {
        const result = await mermaid.render(`mmd-${id}-${theme}`, chart);
        if (mounted) {
          setSvg(result.svg);
          setError('');
        }
      } catch (err) {
        if (mounted) {
          setError(err instanceof Error ? err.message : 'Failed to render diagram');
          setSvg('');
        }
      }
    })();

    return () => {
      mounted = false;
    };
  }, [chart, id, theme]);

  if (error) {
    return <div className="mdv-mermaid-error">Mermaid error: {error}</div>;
  }

  return (
    <div
      className="mdv-mermaid-block"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
