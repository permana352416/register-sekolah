// setup-git-init.cjs
const { execSync } = require("child_process");

const name = "Ari";
const email = "emailkamu@example.com"; // Ganti dengan email GitHub / email commit kamu

try {
  console.log("⚙️  Mengatur identitas Git...");
  execSync(`git config user.name "${name}"`);
  execSync(`git config user.email "${email}"`);
  execSync(`git config core.autocrlf true`);
  console.log("✅ Identitas Git & core.autocrlf berhasil di-set\n");

  console.log("📦 Menambahkan semua file...");
  execSync("git add .", { stdio: "inherit" });

  console.log("💾 Membuat commit awal...");
  execSync('git commit -m "init: project base setup"', { stdio: "inherit" });

  console.log("\n🎉 Git sudah siap! Repo ini sudah punya commit pertama.");
} catch (err) {
  console.error("❌ Terjadi error:", err.message);
}
