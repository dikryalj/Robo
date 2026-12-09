// Data tautan bio link @dkkk_z.
// Cara menambah topik baru setelah bikin video:
// 1. Ubah featured: false pada item lama jika ingin memindahkan sorotan terbaru.
// 2. Tambahkan objek baru di paling atas array BIO_ITEMS dengan featured: true.

window.BIO_PROFILE = {
  handle: "@dkkk_z",
  name: "Katalog Repo & Situs @dkkk_z",
  bio: "Kumpulan repo GitHub dan situs referensi yang dibahas di seri video pendek @dkkk_z.",
  tiktokUrl: "https://www.tiktok.com/@dkkk_z",
  ctaNote: "Link repo dan situs dari video terbaru selalu muncul paling atas."
};

window.BIO_ITEMS = [
  {
    id: "hyperframes",
    featured: true,
    episode: "Repo #1 · Seri Design AI",
    category: "Video & Motion",
    title: "HyperFrames",
    subtitle: "heygen-com/hyperframes",
    url: "https://github.com/heygen-com/hyperframes",
    actionLabel: "Buka repo GitHub",
    description: "Framework open-source (Apache 2.0) untuk mengubah halaman HTML, CSS, JS, dan animasi jadi video MP4 deterministik lewat CLI atau AI coding agent (Antigravity & Claude Code).",
    command: "npx skills add heygen-com/hyperframes"
  },
  {
    id: "rembg",
    featured: false,
    episode: "Repo #2 · Seri Design AI (23.59)",
    category: "Design with AI",
    title: "rembg",
    subtitle: "danielgatis/rembg",
    url: "https://github.com/danielgatis/rembg",
    actionLabel: "Buka repo GitHub",
    description: "Tool open-source (MIT) berbasis Python & CLI untuk menghapus background gambar secara lokal 100% gratis tanpa limit dan tanpa watermark (satuan, satu folder, atau HTTP server).",
    command: 'pip install "rembg[cpu,cli]"'
  },
  {
    id: "recent-design",
    featured: false,
    episode: "Hari #4 · Design with AI",
    category: "Design with AI",
    title: "recent.design",
    subtitle: "recent.design",
    url: "https://recent.design",
    actionLabel: "Buka recent.design",
    description: "Galeri inspirasi desain digital terkurasi yang update tiap hari (Web, Interface, Motion, Branding). Cocok jadi patokan visual sebelum prompt ke AI."
  },
  {
    id: "header-design",
    featured: false,
    episode: "Hari #5 · Design with AI",
    category: "Design with AI",
    title: "header.design",
    subtitle: "header.design",
    url: "https://header.design",
    actionLabel: "Buka header.design",
    description: "Koleksi referensi header website beserta prompt dan kode siap pakai untuk mempercepat pembuatan bagian atas halaman."
  },
  {
    id: "landdding",
    featured: false,
    episode: "Hari #3 · Design with AI",
    category: "Design with AI",
    title: "landdding.com",
    subtitle: "landdding.com",
    url: "https://landdding.com",
    actionLabel: "Buka landdding.com",
    description: "Galeri landing page pilihan buat cari inspirasi struktur hero, tata letak bagian produk, dan alur halaman."
  },
  {
    id: "fontinlogo",
    featured: false,
    episode: "Hari #2 · Design with AI",
    category: "Design with AI",
    title: "fontinlogo.com",
    subtitle: "fontinlogo.com",
    url: "https://fontinlogo.com",
    actionLabel: "Buka fontinlogo.com",
    description: "Direktori nama font yang dipakai di balik logo brand terkenal sebagai referensi tipografi proyek."
  },
  {
    id: "jiro-build",
    featured: false,
    episode: "Hari #1 · Design with AI",
    category: "Design with AI",
    title: "jiro.build",
    subtitle: "jiro.build",
    url: "https://jiro.build",
    actionLabel: "Buka jiro.build",
    description: "Kumpulan lebih dari 1.500 prompt terstruktur untuk membangun tampilan website dengan AI."
  },
  {
    id: "openmontage",
    featured: false,
    episode: "Video #9-10",
    category: "Video & Motion",
    title: "OpenMontage",
    subtitle: "OpenMontageInc/OpenMontage",
    url: "https://github.com/OpenMontageInc/OpenMontage",
    actionLabel: "Buka repo GitHub",
    description: "Sistem produksi video agentic berbasis skill dan pipeline YAML untuk membantu AI menyusun naskah sampai render video."
  },
  {
    id: "bang-motion",
    featured: false,
    episode: "Video #9",
    category: "Video & Motion",
    title: "bang-motion",
    subtitle: "bangtutorial/bang-motion",
    url: "https://github.com/bangtutorial/bang-motion",
    actionLabel: "Buka repo GitHub",
    description: "Skill animasi motion graphics di browser yang mengekspor kinetic typography dan adegan explainer ke file HTML mandiri."
  },
  {
    id: "lemo-opuscar",
    featured: false,
    episode: "Video #9",
    category: "Video & Motion",
    title: "lemo-opuscar",
    subtitle: "lemomo-ai/lemo-opuscar",
    url: "https://github.com/lemomo-ai/lemo-opuscar",
    actionLabel: "Buka repo GitHub",
    description: "Koleksi gaya film berbasis kode dan panduan eksekusi visual untuk membuat animasi pendek terprogram."
  },
  {
    id: "claude-trading-skills",
    featured: false,
    episode: "Video #8",
    category: "Claude Code & Workflow",
    title: "claude-trading-skills",
    subtitle: "tradermonty/claude-trading-skills",
    url: "https://github.com/tradermonty/claude-trading-skills",
    actionLabel: "Buka repo GitHub",
    description: "Paket skill Claude Code untuk analisis teknikal pasar, penyaringan saham, dan manajemen risiko portofolio."
  },
  {
    id: "figcraft",
    featured: false,
    episode: "Video #7",
    category: "Design with AI",
    title: "FigCraft",
    subtitle: "storytold/figcraft",
    url: "https://github.com/storytold/figcraft",
    actionLabel: "Buka repo GitHub",
    description: "Alat desain antarmuka open-source berbasis Rust dengan dukungan MCP agar agen AI bisa ikut mengedit layar UI."
  },
  {
    id: "rtk",
    featured: false,
    episode: "Video #6",
    category: "Hemat Token & Review",
    title: "rtk",
    subtitle: "rtk-ai/rtk",
    url: "https://github.com/rtk-ai/rtk",
    actionLabel: "Buka repo GitHub",
    description: "Proxy CLI berbasis Rust untuk menyaring dan memadatkan output terminal sebelum masuk ke konteks LLM."
  },
  {
    id: "agent-skills",
    featured: false,
    episode: "Video #5",
    category: "Claude Code & Workflow",
    title: "agent-skills",
    subtitle: "addyosmani/agent-skills",
    url: "https://github.com/addyosmani/agent-skills",
    actionLabel: "Buka repo GitHub",
    description: "Kumpulan standar rekayasa perangkat lunak modular untuk membantu agen coding menjaga struktur kode tetap rapi."
  },
  {
    id: "humanizer",
    featured: false,
    episode: "Video #4",
    category: "Hemat Token & Review",
    title: "humanizer",
    subtitle: "blader/humanizer",
    url: "https://github.com/blader/humanizer",
    actionLabel: "Buka repo GitHub",
    description: "Skill untuk membersihkan pola tulisan kaku khas AI agar naskah terdengar lebih alami."
  },
  {
    id: "chrome-devtools-mcp",
    featured: false,
    episode: "Video #3",
    category: "Hemat Token & Review",
    title: "chrome-devtools-mcp",
    subtitle: "ChromeDevTools/chrome-devtools-mcp",
    url: "https://github.com/ChromeDevTools/chrome-devtools-mcp",
    actionLabel: "Buka repo GitHub",
    description: "Server MCP resmi Chrome DevTools agar agen AI bisa mengecek DOM, log console, dan screenshot browser langsung."
  },
  {
    id: "caveman",
    featured: false,
    episode: "Video #3",
    category: "Hemat Token & Review",
    title: "caveman",
    subtitle: "JuliusBrussee/caveman",
    url: "https://github.com/JuliusBrussee/caveman",
    actionLabel: "Buka repo GitHub",
    description: "Skill pemangkas basa-basi respons AI agar jawaban singkat tanpa mengorbankan blok kode dan log error."
  },
  {
    id: "plannotator",
    featured: false,
    episode: "Video #3",
    category: "Claude Code & Workflow",
    title: "plannotator",
    subtitle: "backnotprop/plannotator",
    url: "https://github.com/backnotprop/plannotator",
    actionLabel: "Buka repo GitHub",
    description: "Antarmuka browser lokal untuk meninjau dan memberi catatan langsung pada rencana kerja maupun diff agen AI."
  },
  {
    id: "superpowers",
    featured: false,
    episode: "Video #2",
    category: "Claude Code & Workflow",
    title: "superpowers",
    subtitle: "obra/superpowers",
    url: "https://github.com/obra/superpowers",
    actionLabel: "Buka repo GitHub",
    description: "Alur kerja terstruktur untuk agen coding: mulai dari brainstorming, menyusun rencana, menulis test, baru ngoding.",
    command: "/plugin marketplace add obra/superpowers-marketplace"
  },
  {
    id: "claude-mem",
    featured: false,
    episode: "Video #2",
    category: "Claude Code & Workflow",
    title: "claude-mem",
    subtitle: "thedotmack/claude-mem",
    url: "https://github.com/thedotmack/claude-mem",
    actionLabel: "Buka repo GitHub",
    description: "Penyimpan dan perangkum riwayat sesi kerja otomatis supaya konteks proyek tetap terbaca saat buka sesi baru.",
    command: "npx claude-mem install"
  },
  {
    id: "andrej-karpathy-skills",
    featured: false,
    episode: "Video #2",
    category: "Claude Code & Workflow",
    title: "andrej-karpathy-skills",
    subtitle: "forrestchang/andrej-karpathy-skills",
    url: "https://github.com/forrestchang/andrej-karpathy-skills",
    actionLabel: "Buka repo GitHub",
    description: "File aturan CLAUDE.md berisi prinsip disiplin ngoding agar AI tidak over-engineering dan tetap fokus ke target.",
    command: "/plugin marketplace add forrestchang/andrej-karpathy-skills"
  },
  {
    id: "spec-kit",
    featured: false,
    episode: "Video #1",
    category: "Claude Code & Workflow",
    title: "spec-kit",
    subtitle: "github/spec-kit",
    url: "https://github.com/github/spec-kit",
    actionLabel: "Buka repo GitHub",
    description: "Toolkit Spec-Driven Development untuk menyusun spesifikasi dan rencana kerja sebelum agen AI mengeksekusi kode."
  },
  {
    id: "gstack",
    featured: false,
    episode: "Video #1",
    category: "Claude Code & Workflow",
    title: "gstack",
    subtitle: "garrytan/gstack",
    url: "https://github.com/garrytan/gstack",
    actionLabel: "Buka repo GitHub",
    description: "Kumpulan workflow peran (product manager, engineer, QA) untuk menjalankan tinjauan berlapis di Claude Code."
  },
  {
    id: "pr-agent",
    featured: false,
    episode: "Video #1",
    category: "Hemat Token & Review",
    title: "pr-agent",
    subtitle: "qodo-ai/pr-agent",
    url: "https://github.com/qodo-ai/pr-agent",
    actionLabel: "Buka repo GitHub",
    description: "Alat review Pull Request otomatis untuk merangkum perubahan kode, mendeteksi bug, dan memberi saran perbaikan."
  }
];
