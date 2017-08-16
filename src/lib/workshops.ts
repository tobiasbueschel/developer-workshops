import "server-only";
import path from "node:path";
import { promises as fs } from "node:fs";
import matter from "gray-matter";

export type WorkshopMeta = {
  id: string;
  title: string;
  description?: string;
  tags?: string[];
  duration?: string | number;
};

export type WorkshopContent = WorkshopMeta & {
  content: string;
};

function getRootDir(): string {
  return process.cwd();
}

export function getWorkshopsDir(): string {
  return path.join(getRootDir(), "workshops");
}

export async function listWorkshopIds(): Promise<string[]> {
  const dir = getWorkshopsDir();
  const entries = await fs.readdir(dir, { withFileTypes: true });
  return entries
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort((a, b) => a.localeCompare(b));
}

export async function readWorkshopMarkdown(workshopId: string): Promise<WorkshopContent | null> {
  const dir = getWorkshopsDir();
  const readmePath = path.join(dir, workshopId, "README.md");
  try {
    const raw = await fs.readFile(readmePath, "utf8");
    const { content, data } = matter(raw);
    const title =
      (typeof data.title === "string" && data.title) || firstHeading(content) || workshopId;
    const description =
      (typeof data.description === "string" && data.description) || firstParagraph(content);
    const tags = Array.isArray((data as any).tags)
      ? ((data as any).tags as unknown[]).map((t) => String(t))
      : typeof (data as any).tags === "string"
        ? String((data as any).tags)
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : undefined;
    const duration =
      typeof (data as any).duration === "string" || typeof (data as any).duration === "number"
        ? (data as any).duration
        : undefined;
    return { id: workshopId, title, description, tags, duration, content };
  } catch {
    return null;
  }
}

export async function listWorkshops(): Promise<WorkshopMeta[]> {
  const ids = await listWorkshopIds();
  const metas: WorkshopMeta[] = [];
  for (const id of ids) {
    const content = await readWorkshopMarkdown(id);
    if (content) {
      metas.push({
        id,
        title: content.title,
        description: content.description,
        tags: content.tags,
        duration: content.duration,
      });
    }
  }
  return metas;
}

function firstHeading(md: string): string | undefined {
  const lines = md.split(/\r?\n/);
  for (const line of lines) {
    const m = /^(?:#|##)\s+(.+)$/.exec(line.trim());
    if (m) return m[1].trim();
  }
  return undefined;
}

function firstParagraph(md: string): string | undefined {
  const parts = md
    .split(/\r?\n\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  for (const p of parts) {
    if (!p.startsWith("#") && !p.startsWith("<")) {
      return p.replace(/[`*_>#-]/g, "").slice(0, 200);
    }
  }
  return undefined;
}
