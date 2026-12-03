import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

// One cover picture per article: public/insights/<article-slug>/cover.png (or .jpg / .webp / .avif).
const EXT = /\.(png|jpe?g|webp|avif|gif)$/i;

export function getPostCover(slug: string): string | undefined {
  const dir = join(process.cwd(), "public", "insights", slug);
  if (!existsSync(dir)) return undefined;
  const f = readdirSync(dir).find((n) => EXT.test(n) && n.replace(EXT, "").toLowerCase() === "cover");
  return f ? `/insights/${slug}/${encodeURIComponent(f)}` : undefined;
}
