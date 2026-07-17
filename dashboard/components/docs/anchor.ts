import type { Annotation } from './annotation-types';

const CONTEXT_LEN = 32;

export interface AnchorDraft {
  exact: string;
  prefix: string;
  suffix: string;
}

const SKIP_SELECTOR = '.mdv-mermaid-block,.katex,.katex-display';

function isInSkipped(node: Node): boolean {
  let cur: Node | null = node;
  while (cur && cur.nodeType !== Node.DOCUMENT_NODE) {
    if (cur.nodeType === Node.ELEMENT_NODE) {
      const el = cur as Element;
      if (el.matches?.(SKIP_SELECTOR) || el.closest?.(SKIP_SELECTOR)) return true;
    }
    cur = cur.parentNode;
  }
  return false;
}

function collectTextNodes(root: HTMLElement): Text[] {
  const out: Text[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.textContent) return NodeFilter.FILTER_REJECT;
      if (isInSkipped(node)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  let n = walker.nextNode();
  while (n) {
    out.push(n as Text);
    n = walker.nextNode();
  }
  return out;
}

interface CharMap {
  text: string;
  offsets: Array<{ node: Text; start: number; end: number }>;
}

function buildCharMap(root: HTMLElement): CharMap {
  const nodes = collectTextNodes(root);
  const offsets: CharMap['offsets'] = [];
  let pos = 0;
  let text = '';
  for (const node of nodes) {
    const len = node.textContent?.length ?? 0;
    if (len === 0) continue;
    offsets.push({ node, start: pos, end: pos + len });
    text += node.textContent;
    pos += len;
  }
  return { text, offsets };
}

function locateRange(
  range: Range,
  map: CharMap,
): { start: number; end: number } | null {
  let start = -1;
  let end = -1;
  for (const entry of map.offsets) {
    if (range.startContainer === entry.node) {
      start = entry.start + range.startOffset;
    }
    if (range.endContainer === entry.node) {
      end = entry.start + range.endOffset;
    }
  }
  if (start < 0 || end < 0 || end <= start) return null;
  return { start, end };
}

export function serializeSelection(
  range: Range,
  root: HTMLElement,
): AnchorDraft | null {
  if (range.collapsed) return null;
  if (isInSkipped(range.startContainer) || isInSkipped(range.endContainer)) {
    return null;
  }
  if (!root.contains(range.startContainer) || !root.contains(range.endContainer)) {
    return null;
  }
  const map = buildCharMap(root);
  const located = locateRange(range, map);
  if (!located) return null;
  const { start, end } = located;
  const exact = map.text.slice(start, end);
  if (exact.trim().length === 0) return null;
  const prefix = map.text.slice(Math.max(0, start - CONTEXT_LEN), start);
  const suffix = map.text.slice(end, Math.min(map.text.length, end + CONTEXT_LEN));
  return { exact, prefix, suffix };
}

interface ResolvedMatch {
  start: number;
  end: number;
}

function findAnchorMatch(
  text: string,
  anchor: Pick<Annotation, 'exact' | 'prefix' | 'suffix'>,
): ResolvedMatch | null {
  const { exact, prefix, suffix } = anchor;
  if (!exact) return null;

  // Prefer prefix+exact+suffix unique match
  if (prefix || suffix) {
    const combo = prefix + exact + suffix;
    const idx = text.indexOf(combo);
    if (idx >= 0) {
      const start = idx + prefix.length;
      return { start, end: start + exact.length };
    }
  }

  // Fall back to exact-only; if multiple, pick the one closest to prefix/suffix context
  const matches: number[] = [];
  let from = 0;
  while (true) {
    const idx = text.indexOf(exact, from);
    if (idx < 0) break;
    matches.push(idx);
    from = idx + 1;
  }
  if (matches.length === 0) return null;
  if (matches.length === 1) {
    return { start: matches[0], end: matches[0] + exact.length };
  }
  // Score each match by how well its surroundings match prefix/suffix
  let best = matches[0];
  let bestScore = -1;
  for (const m of matches) {
    const pre = text.slice(Math.max(0, m - prefix.length), m);
    const suf = text.slice(m + exact.length, m + exact.length + suffix.length);
    let score = 0;
    for (let i = 0; i < Math.min(pre.length, prefix.length); i++) {
      if (pre[pre.length - 1 - i] === prefix[prefix.length - 1 - i]) score++;
      else break;
    }
    for (let i = 0; i < Math.min(suf.length, suffix.length); i++) {
      if (suf[i] === suffix[i]) score++;
      else break;
    }
    if (score > bestScore) {
      bestScore = score;
      best = m;
    }
  }
  return { start: best, end: best + exact.length };
}

function wrapRange(
  map: CharMap,
  start: number,
  end: number,
  className: string,
  attrs: Record<string, string>,
): HTMLElement[] {
  const wrapped: HTMLElement[] = [];
  for (const entry of map.offsets) {
    if (entry.end <= start || entry.start >= end) continue;
    const node = entry.node;
    if (!node.parentNode) continue;
    const localStart = Math.max(0, start - entry.start);
    const localEnd = Math.min(node.textContent!.length, end - entry.start);
    if (localEnd <= localStart) continue;

    // Split the text node so the slice is its own node
    let target: Text = node;
    if (localStart > 0) {
      target = target.splitText(localStart);
    }
    const tailLen = target.textContent!.length - (localEnd - localStart);
    if (tailLen > 0) {
      target.splitText(localEnd - localStart);
    }

    const mark = document.createElement('mark');
    mark.className = className;
    for (const [k, v] of Object.entries(attrs)) {
      mark.setAttribute(k, v);
    }
    target.parentNode?.insertBefore(mark, target);
    mark.appendChild(target);
    wrapped.push(mark);
  }
  return wrapped;
}

export function unwrapHighlights(root: HTMLElement): void {
  const marks = root.querySelectorAll('mark[data-anno-id]');
  marks.forEach((m) => {
    const parent = m.parentNode;
    if (!parent) return;
    while (m.firstChild) parent.insertBefore(m.firstChild, m);
    parent.removeChild(m);
  });
  root.normalize();
}

export interface ApplyResult {
  applied: number;
  missed: number;
  marksById: Record<string, HTMLElement[]>;
}

export function applyHighlights(
  root: HTMLElement,
  annotations: Annotation[],
): ApplyResult {
  unwrapHighlights(root);
  let applied = 0;
  let missed = 0;
  const marksById: Record<string, HTMLElement[]> = {};

  // Re-build the char map after every insertion because wrapping splits text nodes
  for (const anno of annotations) {
    const map = buildCharMap(root);
    const match = findAnchorMatch(map.text, anno);
    if (!match) {
      missed++;
      continue;
    }
    const marks = wrapRange(map, match.start, match.end, 'mdv-mark', {
      'data-anno-id': anno.id,
      title: anno.note || '(no note)',
    });
    if (marks.length > 0) {
      marksById[anno.id] = marks;
      applied++;
    } else {
      missed++;
    }
  }
  return { applied, missed, marksById };
}
