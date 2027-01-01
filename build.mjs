import { cp, mkdir, rm } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
await mkdir("dist/assets", { recursive: true });
await mkdir("dist/server", { recursive: true });

for (const file of ["index.html", "2026-Dev-Trip.html", "resume.html", "styles.css", "resume.css", "script.js", "robots.txt", "sitemap.xml"]) {
  await cp(file, `dist/${file}`);
}

await cp("assets/Mukil_Rajeev_Resume.pdf", "dist/assets/Mukil_Rajeev_Resume.pdf");
await cp("server/index.js", "dist/server/index.js");
await cp("TripDiary", "dist/TripDiary", { recursive: true });
