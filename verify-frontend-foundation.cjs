// verify-frontend-foundation.js
const fs = require("fs");
const { execSync } = require("child_process");

console.log("🔍 Verifikasi Fondasi Frontend Web Register\n");

// 1️⃣ Cek inisialisasi project (folder .git)
if (fs.existsSync(".git")) {
  console.log("✅ Git repository terdeteksi");
} else {
  console.log("❌ Belum ada .git — inisialisasi git terlebih dahulu");
}

// 2️⃣ Cek dependency inti di package.json
try {
  const pkg = require("./package.json");
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  const coreLibs = ["react-router-dom", "axios", "react", "react-dom"];
  let missing = coreLibs.filter((lib) => !deps[lib]);
  if (missing.length === 0) {
    console.log("✅ Dependency inti sudah terinstall");
  } else {
    console.log(`❌ Dependency belum lengkap: ${missing.join(", ")}`);
  }
} catch {
  console.log("❌ Tidak menemukan package.json — pastikan berada di root proyek");
}

// 3️⃣ Cek alias & struktur folder
const expectedDirs = ["src/components", "src/pages", "src/hooks", "src/utils", "src/tests"];
let missingDirs = expectedDirs.filter((dir) => !fs.existsSync(dir));
if (missingDirs.length === 0) {
  console.log("✅ Struktur folder utama sudah ada");
} else {
  console.log(`❌ Folder berikut belum ada: ${missingDirs.join(", ")}`);
}
if (fs.existsSync("jsconfig.json") || fs.existsSync("tsconfig.json")) {
  console.log("✅ File konfigurasi alias ditemukan");
} else {
  console.log("❌ Belum ada jsconfig.json/tsconfig.json untuk alias");
}

// 4️⃣ Cek linting & alias check
try {
  execSync("npm run lint", { stdio: "ignore" });
  console.log("✅ Lint check lolos");
} catch {
  console.log("❌ Lint check gagal — periksa konfigurasi eslint/prettier");
}

try {
  execSync("npm run alias:dry", { stdio: "ignore" });
  console.log("✅ Alias check lolos");
} catch {
  console.log("❌ Alias check gagal — pastikan skrip alias:dry tersedia");
}

console.log("\n📋 Verifikasi selesai. Perbaiki tanda ❌ sebelum lanjut ke tahap berikutnya.");
