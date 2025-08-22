// scripts/alias-to-relative.js
import fs from "fs";
import path from "path";
import { glob } from "glob";

// 🔹 Load alias map dari config terpisah
const aliasConfigPath = path.resolve("alias.config.json");
if (!fs.existsSync(aliasConfigPath)) {
  console.error("❌ alias.config.json tidak ditemukan");
  process.exit(1);
}
const aliasMap = JSON.parse(fs.readFileSync(aliasConfigPath, "utf8"));

const baseDir = path.resolve("src/test-utils");
const dryRun = process.argv.includes("--dry");

const logFile = ".alias-update-log.md";
let logContent = `# Alias → Relative Path Update Log\n\n_Run: ${new Date().toISOString()}_\n\n`;

const files = await glob(`${baseDir}/**/*.{js,jsx,ts,tsx}`);

for (const file of files) {
  let content = fs.readFileSync(file, "utf8");
  let updated = content;

  for (const [alias, targetPath] of Object.entries(aliasMap)) {
    const regex = new RegExp(`from ['"]${alias}(\\/[^'"]*)?['"]`, "g");
    updated = updated.replace(regex, (_match, subPath = "") => {
      const absoluteTarget = path.resolve(targetPath + subPath);
      let relativePath = path
        .relative(path.dirname(file), absoluteTarget)
        .replace(/\\/g, "/");
      if (!relativePath.startsWith(".")) {
        relativePath = "./" + relativePath;
      }
      return `from "${relativePath}"`;
    });
  }

  if (updated !== content) {
    logContent += `- **${path.relative(process.cwd(), file)}** updated\n`;
    if (!dryRun) {
      fs.writeFileSync(file, updated, "utf8");
    }
  }
}

if (logContent.trim() !== "") {
  fs.writeFileSync(logFile, logContent, "utf8");
  console.log(`📄 Log saved to ${logFile}`);
}

console.log(
  dryRun
    ? "📝 Dry run selesai — tidak ada file yang diubah"
    : "🚀 Alias → relative path conversion complete"
);
