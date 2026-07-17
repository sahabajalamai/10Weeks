import path from 'node:path';
import fs from 'node:fs/promises';
import { WORKSPACE_ROOT } from './workspace';

export interface DocNode {
  name: string;
  path: string;
  type: 'file' | 'dir';
  children?: DocNode[];
}

const IGNORE_DIRS = new Set([
  'node_modules',
  '.next',
  '.git',
  '.vscode',
  '.idea',
  '__pycache__',
  '.venv',
  'venv',
  'dist',
  'build',
  'dashboard',
  'markdown-viewer',
]);

function toPosix(p: string): string {
  return p.split(path.sep).join('/');
}

export async function walkDocs(rel: string = ''): Promise<DocNode[]> {
  const abs = rel ? path.join(WORKSPACE_ROOT, rel) : WORKSPACE_ROOT;
  let entries;
  try {
    entries = await fs.readdir(abs, { withFileTypes: true });
  } catch {
    return [];
  }

  const nodes: DocNode[] = [];
  for (const ent of entries) {
    if (IGNORE_DIRS.has(ent.name)) continue;
    if (ent.name.startsWith('.')) continue;

    const childRel = rel ? path.join(rel, ent.name) : ent.name;
    if (ent.isDirectory()) {
      const children = await walkDocs(childRel);
      if (children.length > 0) {
        nodes.push({
          name: ent.name,
          path: toPosix(childRel),
          type: 'dir',
          children,
        });
      }
    } else if (ent.isFile() && ent.name.toLowerCase().endsWith('.md')) {
      nodes.push({
        name: ent.name,
        path: toPosix(childRel),
        type: 'file',
      });
    }
  }

  nodes.sort((a, b) => {
    if (a.type !== b.type) return a.type === 'dir' ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
  return nodes;
}

export async function readDoc(relPath: string): Promise<string> {
  const normalized = relPath.replace(/\\/g, '/').replace(/^\/+/, '');
  const target = path.resolve(WORKSPACE_ROOT, normalized);

  const rootWithSep = WORKSPACE_ROOT.endsWith(path.sep)
    ? WORKSPACE_ROOT
    : WORKSPACE_ROOT + path.sep;
  if (target !== WORKSPACE_ROOT && !target.startsWith(rootWithSep)) {
    throw new Error('Path traversal blocked');
  }
  if (!target.toLowerCase().endsWith('.md')) {
    throw new Error('Only .md files allowed');
  }
  return fs.readFile(target, 'utf8');
}
