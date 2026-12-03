import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

// One picture per project. Save it as  public/work/<project-folder>/main.png  (or .jpg / .webp / .avif).
// It is the card picture on the Our Work page and the picture at the top of the project page.
const EXT = /\.(png|jpe?g|webp|avif|gif)$/i;

export function getMainImage(slug: string): string | undefined {
  const dir = join(process.cwd(), "public", "work", slug);
  if (!existsSync(dir)) return undefined;
  const f = readdirSync(dir).find((n) => EXT.test(n) && n.replace(EXT, "").toLowerCase() === "main");
  return f ? `/work/${slug}/${encodeURIComponent(f)}` : undefined;
}
