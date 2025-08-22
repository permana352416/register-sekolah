import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
import os

# Ensure output directory exists
output_dir = '/mnt/data'
os.makedirs(output_dir, exist_ok=True)

# Define steps and substeps
steps = {
    "1. Setup Fondasi Proyek": [
        "Inisialisasi project (React/Vite/Next sesuai stack)",
        "Install dependency inti (React Router, state management, axios/fetch, testing lib)",
        "Konfigurasi alias & struktur folder",
        "Pasang linting, prettier, dan alias check"
    ],
    "2. Routing & Navigasi": [
        "Definisikan route utama",
        "Implementasi ProtectedRoute",
        "Tambahkan navigasi dasar"
    ],
    "3. Komponen Reusable": [
        "UI dasar: Button, Input, Modal, Alert/Snackbar",
        "Layout wrapper",
        "Form field group"
    ],
    "4. Form Registrasi": [
        "Field input",
        "Validasi realtime",
        "Submit → panggil API",
        "Multi‑step form (Opsional)",
        "Upload dokumen (jika diperlukan)"
    ],
    "5. Integrasi State & API": [
        "Setup state management",
        "API: register, login, cek status peserta",
        "Global loading & error handler"
    ],
    "6. Halaman Admin": [
        "Tabel daftar pendaftar",
        "View detail peserta",
        "Tombol Approve/Reject"
    ],
    "7. UI/UX Finalisasi": [
        "Pastikan responsif",
        "Styling clean",
        "Gunakan komponen reusable"
    ],
    "8. Testing & Audit": [
        "Unit test komponen inti",
        "Integrasi test alur",
        "Lint & alias check lulus",
        "Update README & catatan audit"
    ]
}

# Create figure
fig, ax = plt.subplots(figsize=(12, 16))
ax.set_xlim(0, 10)
ax.set_ylim(0, len(steps) * 5)
ax.axis('off')

colors = plt.cm.plasma(range(0, 256, int(256 / len(steps))))

# Draw boxes and arrows
for i, (step, substeps) in enumerate(steps.items()):
    y = len(steps) * 5 - i * 5 - 1
    ax.add_patch(mpatches.FancyBboxPatch((1, y), 8, 0.8, boxstyle="round,pad=0.1", color=colors[i], alpha=0.6))
    ax.text(1.2, y + 0.4, step, fontsize=12, va='center', ha='left', weight='bold')
    for j, sub in enumerate(substeps):
        ax.text(1.5, y - (j + 1) * 0.6, f"- {sub}", fontsize=10, va='top', ha='left')
    if i < len(steps) - 1:
        ax.annotate('', xy=(5, y - len(substeps) * 0.6 - 0.5), xytext=(5, y - len(substeps) * 0.6 - 2.5),
                    arrowprops=dict(arrowstyle="->", lw=2))

# Save diagram
output_path = os.path.join(output_dir, 'frontend_register_mvp_flow_diagram.png')
plt.tight_layout()
plt.savefig(output_path)
plt.close()
