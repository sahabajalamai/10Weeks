import { walkDocs } from "@/lib/docs-tree";
import Reader from "./reader";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export interface WorkspaceFile {
  /** Full path relative to workspace root, e.g. "tutorials/coding/python/Tutorial_01.md" */
  path: string;
  /** Just the filename, e.g. "Tutorial_01.md" */
  name: string;
  /** Parent directory, e.g. "tutorials/coding/python" (empty string for root) */
  dir: string;
}

export default async function ReadPage() {
  const tree = await walkDocs();
  const files: WorkspaceFile[] = [];
  const walk = (nodes: typeof tree) => {
    for (const n of nodes) {
      if (n.type === "file") {
        const lastSlash = n.path.lastIndexOf("/");
        files.push({
          path: n.path,
          name: n.name,
          dir: lastSlash === -1 ? "" : n.path.slice(0, lastSlash),
        });
      } else if (n.children) {
        walk(n.children);
      }
    }
  };
  walk(tree);
  files.sort((a, b) => {
    // Root files first, then alphabetical by dir, then filename
    if (a.dir === "" && b.dir !== "") return -1;
    if (b.dir === "" && a.dir !== "") return 1;
    if (a.dir !== b.dir) return a.dir.localeCompare(b.dir);
    return a.name.localeCompare(b.name);
  });

  return <Reader workspaceFiles={files} />;
}
