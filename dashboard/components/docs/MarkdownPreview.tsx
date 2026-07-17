'use client';

import { forwardRef, useImperativeHandle, useLayoutEffect, useMemo, useRef } from 'react';
import { marked } from 'marked';
import katex from 'katex';
import MermaidBlock from './MermaidBlock';
import type { Annotation } from './annotation-types';
import { applyHighlights, type ApplyResult } from './anchor';

type Segment =
  | { type: 'html'; value: string }
  | { type: 'mermaid'; value: string };

const MERMAID_FENCE = /```mermaid[ \t]*\r?\n([\s\S]*?)```/g;

function stripFrontmatter(md: string): string {
  const fenced = md.replace(/^﻿?---[ \t]*\r?\n[\s\S]*?\r?\n---[ \t]*(?:\r?\n|$)/, '');
  if (fenced !== md) return fenced;

  const stripped = md.replace(/^﻿/, '');
  const lines = stripped.split(/\r?\n/);
  let start = 0;
  while (start < lines.length && lines[start].trim() === '') start++;
  if (start >= lines.length) return md;
  if (!/^[A-Za-z_][\w-]*:(?:\s|$)/.test(lines[start])) return md;

  let i = start;
  let yamlLineCount = 0;
  while (i < lines.length) {
    const line = lines[i];
    const isBlank = line.trim() === '';
    const isKey = /^[A-Za-z_][\w-]*:(?:\s|$)/.test(line);
    const isIndented = /^[ \t]+\S/.test(line);
    const isListItem = /^- /.test(line);
    const isBlockScalar = line === '|' || line === '>' || /:\s*[|>][+-]?\s*$/.test(line);
    if (isBlank || isKey || isIndented || isListItem || isBlockScalar) {
      if (!isBlank) yamlLineCount++;
      i++;
      continue;
    }
    break;
  }
  if (yamlLineCount < 2) return md;
  while (i < lines.length && lines[i].trim() === '') i++;
  return lines.slice(i).join('\n');
}

function preprocessForPreview(md: string): string {
  return md
    .replace(/!\[\[([^\]]+)\]\]/g, (_, t: string) => `\n\n> **↪ Embedded page:** ${t.trim()}\n\n`)
    .replace(/\[\[([^\]]+)\]\]/g, (_, t: string) => `**${t.trim()}**`);
}

function renderMath(md: string): string {
  let out = md.replace(/\$\$\s*([\s\S]+?)\s*\$\$/g, (whole, tex: string) => {
    try {
      return `\n\n<div class="katex-block">${katex.renderToString(tex.trim(), {
        displayMode: true,
        throwOnError: false,
      })}</div>\n\n`;
    } catch {
      return whole;
    }
  });
  out = out.replace(/(?<!\$)\$([^$\n]+?)\$(?!\$)/g, (whole, tex: string) => {
    try {
      return katex.renderToString(tex.trim(), { displayMode: false, throwOnError: false });
    } catch {
      return whole;
    }
  });
  return out;
}

function toHtml(md: string): string {
  const parsed = marked.parse(renderMath(preprocessForPreview(md)), {
    gfm: true,
    breaks: false,
  });
  return typeof parsed === 'string' ? parsed : '';
}

export interface MarkdownPreviewHandle {
  jumpToAnnotation: (id: string) => void;
  getContainer: () => HTMLDivElement | null;
}

interface Props {
  content: string;
  annotations: Annotation[];
  onApplyResult?: (result: ApplyResult) => void;
}

const MarkdownPreview = forwardRef<MarkdownPreviewHandle, Props>(function MarkdownPreview(
  { content, annotations, onApplyResult },
  ref,
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const marksByIdRef = useRef<Record<string, HTMLElement[]>>({});

  const segments = useMemo<Segment[]>(() => {
    const src = stripFrontmatter(content || '');
    const parts: Segment[] = [];
    let last = 0;
    let match: RegExpExecArray | null;
    MERMAID_FENCE.lastIndex = 0;
    while ((match = MERMAID_FENCE.exec(src)) !== null) {
      if (match.index > last) {
        parts.push({ type: 'html', value: toHtml(src.slice(last, match.index)) });
      }
      parts.push({ type: 'mermaid', value: match[1].trim() });
      last = MERMAID_FENCE.lastIndex;
    }
    if (last < src.length) {
      parts.push({ type: 'html', value: toHtml(src.slice(last)) });
    }
    return parts;
  }, [content]);

  // Re-apply highlights every time content or annotations change
  useLayoutEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const result = applyHighlights(root, annotations);
    marksByIdRef.current = result.marksById;
    onApplyResult?.(result);
  }, [segments, annotations, onApplyResult]);

  useImperativeHandle(ref, () => ({
    jumpToAnnotation(id: string) {
      const marks = marksByIdRef.current[id];
      if (!marks || marks.length === 0) return;
      marks[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
      marks.forEach((m) => m.classList.add('is-flashing'));
      setTimeout(() => {
        marks.forEach((m) => m.classList.remove('is-flashing'));
      }, 1400);
    },
    getContainer() {
      return containerRef.current;
    },
  }));

  return (
    <div ref={containerRef} className="prose-tokens mdv-preview">
      {segments.map((seg, i) =>
        seg.type === 'mermaid' ? (
          <MermaidBlock key={i} chart={seg.value} />
        ) : (
          <div key={i} dangerouslySetInnerHTML={{ __html: seg.value }} />
        ),
      )}
    </div>
  );
});

export default MarkdownPreview;
