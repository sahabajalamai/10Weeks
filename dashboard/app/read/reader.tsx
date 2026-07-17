"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import MarkdownPreview from "@/components/docs/MarkdownPreview";
import ThemeToggle from "@/components/docs/ThemeToggle";

interface WorkspaceFile {
  path: string;
  name: string;
  dir: string;
}

interface Props {
  workspaceFiles: WorkspaceFile[];
}

/** Group workspace files by their parent directory, preserving sort order. */
function groupByDir(files: WorkspaceFile[]): { dir: string; files: WorkspaceFile[] }[] {
  const groups: { dir: string; files: WorkspaceFile[] }[] = [];
  let current: { dir: string; files: WorkspaceFile[] } | null = null;
  for (const f of files) {
    if (!current || current.dir !== f.dir) {
      current = { dir: f.dir, files: [] };
      groups.push(current);
    }
    current.files.push(f);
  }
  return groups;
}

type Source =
  | { kind: "none" }
  | { kind: "workspace"; path: string }
  | { kind: "upload"; name: string };

export default function Reader({ workspaceFiles }: Props) {
  const [source, setSource] = useState<Source>({ kind: "none" });
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (source.kind !== "workspace") return;
    setLoading(true);
    setError("");
    const ctrl = new AbortController();
    fetch(`/api/docs/file?path=${encodeURIComponent(source.path)}`, {
      signal: ctrl.signal,
    })
      .then((r) => r.json())
      .then((j) => {
        if (j.error) {
          setError(j.error);
          setContent("");
        } else {
          setContent(j.content);
        }
      })
      .catch((e) => {
        if (e?.name !== "AbortError") setError(String(e));
      })
      .finally(() => setLoading(false));
    return () => ctrl.abort();
  }, [source]);

  // Keep in-app focus state synced with browser fullscreen (Esc exits both)
  useEffect(() => {
    const handler = () => {
      if (!document.fullscreenElement) setIsFocused(false);
    };
    document.addEventListener("fullscreenchange", handler);
    return () => document.removeEventListener("fullscreenchange", handler);
  }, []);

  const toggleFocus = useCallback(async () => {
    const next = !isFocused;
    setIsFocused(next);
    try {
      if (next && !document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else if (!next && document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Browser refused fullscreen — keep in-app focus state anyway
    }
  }, [isFocused]);

  const handleFileUpload = useCallback((file: File) => {
    if (!file.name.toLowerCase().endsWith(".md")) {
      setError("Only .md files are supported.");
      return;
    }
    setError("");
    const reader = new FileReader();
    reader.onload = () => {
      setContent(typeof reader.result === "string" ? reader.result : "");
      setSource({ kind: "upload", name: file.name });
    };
    reader.onerror = () => setError("Failed to read file.");
    reader.readAsText(file);
  }, []);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileUpload(file);
    e.target.value = "";
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileUpload(file);
  };

  const label =
    source.kind === "workspace"
      ? source.path
      : source.kind === "upload"
      ? `uploaded · ${source.name}`
      : "";

  return (
    <div
      className="alloy-notebook-root mdv-shell is-focused"
      style={{ display: "flex", flexDirection: "column" }}
    >
      {!isFocused && (
        <header className="mdv-sidebar-header">
          <div className="mdv-root-label" title="Markdown reader">
            <Link
              href="/"
              className="mdv-back-link"
              title="Back to dashboard"
              style={{ marginRight: "0.75rem" }}
            >
              ← Home
            </Link>
            Markdown reader
          </div>
          <div className="mdv-sidebar-actions">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mdv-back-link"
              title="Upload a .md file from your computer"
            >
              Upload .md
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".md,text/markdown"
              style={{ display: "none" }}
              onChange={onFileChange}
            />
            <select
              className="mdv-back-link"
              style={{ maxWidth: "18rem" }}
              value={source.kind === "workspace" ? source.path : ""}
              onChange={(e) => {
                const path = e.target.value;
                if (path) setSource({ kind: "workspace", path });
              }}
            >
              <option value="">Browse workspace…</option>
              {groupByDir(workspaceFiles).map((group) => (
                <optgroup key={group.dir || "__root__"} label={group.dir || "/ (root)"}>
                  {group.files.map((f) => (
                    <option key={f.path} value={f.path} title={f.path}>
                      {f.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <ThemeToggle />
          </div>
        </header>
      )}

      <main
        className="mdv-main"
        style={{ flex: 1 }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={onDrop}
      >
        {source.kind === "none" && !content && !error && (
          <div className="mdv-empty">
            Upload a <code>.md</code> file, drag one onto this page, or pick a
            workspace file above.
          </div>
        )}
        {loading && <div className="mdv-empty">Loading…</div>}
        {error && <div className="mdv-error">{error}</div>}
        {!loading && !error && content && (
          <article className="mdv-article">
            <div className="mdv-path">
              <span className="mdv-path-text">{label || "reader"}</span>
              <button
                type="button"
                className="mdv-focus-toggle"
                onClick={toggleFocus}
                title={
                  isFocused
                    ? "Exit focus mode (Esc)"
                    : "Focus mode — hide header + fullscreen"
                }
                aria-pressed={isFocused}
              >
                {isFocused ? "Exit focus" : "Focus"}
              </button>
            </div>
            <MarkdownPreview content={content} annotations={[]} />
          </article>
        )}
      </main>
    </div>
  );
}
