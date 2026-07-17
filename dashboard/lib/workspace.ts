import path from "node:path";
import fs from "node:fs/promises";

export const WORKSPACE_ROOT = path.resolve(process.cwd(), "..");

export async function readWorkspaceFile(filePath: string): Promise<string | null> {
  try {
    return await fs.readFile(filePath, "utf-8");
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw err;
  }
}
