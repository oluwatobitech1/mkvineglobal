// Creates one folder per project in public/work/<slug>/ with a short note on the single file name to use.
// Run:  npm run images:setup   (safe to run again; it never touches your pictures)
import { mkdirSync, writeFileSync } from "node:fs";
import { projects } from "../src/content/projects.ts";

let md = "# Project image file names\n\nOne picture per project. Save it as `main.png` (or `.jpg` / `.webp`) in the project's folder.\n\n| Project | Save the picture as |\n| --- | --- |\n";
for (const p of projects) {
  const dir = `public/work/${p.slug}`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/README.txt`, "Save ONE picture here named:  main.png  (or main.jpg / main.webp)\nIt appears on the project page and as the card cover on the Our Work page.\n");
  md += `| ${p.title} | \`${dir}/main.png\` |\n`;
}
writeFileSync("src/docs/BRANDING-IMAGES.md", md);
console.log(md);
