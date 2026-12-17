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
    episode: "Shorts Terbaru · Video Robo Retro",
    category: "Video & Motion",
    title: "HyperFrames",
    subtitle: "heygen-com/hyperframes",
    url: "https://github.com/heygen-com/hyperframes",
    actionLabel: "Buka repo GitHub",
    description: "Framework open-source (Apache 2.0) dari HeyGen untuk mengubah halaman HTML, CSS, JS, dan animasi jadi video MP4 deterministik lewat CLI, Studio gratis, atau AI coding agent (Claude Code, Codex, Cursor, Gemini CLI).",
    command: "npx skills add heygen-com/hyperframes"
  },
  {
    id: "context-mode",
    featured: false,
    episode: "Shorts · Video Robo Retro",
    category: "Hemat Token & Review",
    title: "Context Mode",
    subtitle: "mksglu/context-mode",
    url: "https://github.com/mksglu/context-mode",
    actionLabel: "Buka repo GitHub",
    description: "Plugin gratis dan lokal (zero telemetry) yang menahan output tool berat di sandbox + indeks SQLite FTS5 sehingga konteks AI coding agent lebih hemat hingga 99%."
  },
  {
    id: "openui",
    featured: false,
    episode: "Shorts · Video Robo Retro",
    category: "Design with AI",
    title: "OpenUI",
    subtitle: "thesysdev/openui",
    url: "https://github.com/thesysdev/openui",
    actionLabel: "Buka repo GitHub",
    description: "Generative UI open-source (MIT) dari Thesys yang mengubah jawaban teks AI langsung menjadi komponen UI interaktif secara real-time."
  },
  {
    id: "opencli",
    featured: false,
    episode: "Shorts & Long · Video Robo Retro",
    category: "Claude Code & Workflow",
    title: "OpenCLI",
    subtitle: "jackwener/OpenCLI",
    url: "https://github.com/jackwener/OpenCLI",
    actionLabel: "Buka repo GitHub",
    description: "Alat untuk menjadikan website dan aplikasi apa pun sebagai perintah CLI siap pakai bagi AI agent tanpa perlu ribet setup API key."
  },
  {
    id: "hermes-agent",
    featured: false,
    episode: "Shorts & Long · Video Robo Retro",
    category: "Claude Code & Workflow",
    title: "Hermes Agent",
    subtitle: "NousResearch/hermes-agent",
    url: "https://github.com/NousResearch/hermes-agent",
    actionLabel: "Buka repo GitHub",
    description: "Agen AI open-source dari Nous Research yang punya memori jangka panjang, terus belajar dari workflow kamu, dan bisa dijalankan otomatis."
  },
  {
    id: "openclaw",
    featured: false,
    episode: "Shorts & Long · Video Robo Retro",
    category: "Claude Code & Workflow",
    title: "OpenClaw",
    subtitle: "openclaw/openclaw",
    url: "https://github.com/openclaw/openclaw",
    actionLabel: "Buka repo GitHub",
    description: "Asisten AI personal 24 jam yang terhubung langsung ke WhatsApp, Telegram, Discord, dan alat kerja lain untuk eksekusi tugas otomatis."
  },
  {
    id: "browser-use",
    featured: false,
    episode: "Long Video · Top 5 AI Agents",
    category: "Claude Code & Workflow",
    title: "Browser-Use",
    subtitle: "browser-use/browser-use",
    url: "https://github.com/browser-use/browser-use",
    actionLabel: "Buka repo GitHub",
    description: "Framework open-source untuk membuat AI agent mampu mengendalikan browser, klik tombol, isi form, dan riset web secara otomatis."
  },
  {
    id: "rea",
    featured: false,
    episode: "Shorts & Long · Video Robo Retro",
    category: "Claude Code & Workflow",
    title: "REA (Reverse Engineer Anything)",
    subtitle: "morluto/rea",
    url: "https://github.com/morluto/rea",
    actionLabel: "Buka repo GitHub",
    description: "Toolkit agentic untuk membantu analisis dan reverse engineering perilaku aplikasi hingga binary secara terstruktur."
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
    command: "pip install \"rembg[cpu,cli]\""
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
  },
  {
    id: "serena",
    featured: false,
    episode: "Video Robo #5",
    category: "Claude Code & Workflow",
    title: "Serena",
    subtitle: "oraios/serena",
    url: "https://github.com/oraios/serena",
    actionLabel: "Buka repo GitHub",
    description: "Toolkit coding agent berbasis Language Server Protocol (LSP) & MCP untuk membaca dan mengedit kode pada level simbol secara presisi dan hemat token."
  },
  {
    id: "tiktok-viral-hooks",
    featured: false,
    episode: "Video Robo #8 · Robo Retro",
    category: "Konten & Retensi",
    title: "tiktok-viral-hooks",
    subtitle: "shixinzhang/tiktok-viral-hooks",
    url: "https://github.com/shixinzhang/tiktok-viral-hooks",
    actionLabel: "Buka repo GitHub",
    description: "Dataset dan kerangka analisis hook 3 detik pertama untuk video pendek (TikTok, Reels, Shorts) guna meningkatkan retensi awal penonton."
  },
  {
    id: "repomix",
    featured: false,
    episode: "Video Robo #6",
    category: "Hemat Token & Review",
    title: "Repomix",
    subtitle: "yamadashy/repomix",
    url: "https://github.com/yamadashy/repomix",
    actionLabel: "Buka repo GitHub",
    description: "Mengemas seluruh repository atau codebase menjadi satu file (XML/Markdown/Plain Text) yang rapi dan ramah konteks LLM.",
    command: "npx repomix"
  },
  {
    id: "firecrawl",
    featured: false,
    episode: "Video Robo #4",
    category: "AI Agent & Otomasi",
    title: "Firecrawl",
    subtitle: "firecrawl/firecrawl",
    url: "https://github.com/firecrawl/firecrawl",
    actionLabel: "Buka repo GitHub",
    description: "API dan crawler open-source untuk mengubah website dinamis menjadi Markdown atau data terstruktur yang siap dikonsumsi LLM/RAG."
  },
  {
    id: "context7",
    featured: false,
    episode: "Video Robo #2",
    category: "Claude Code & Workflow",
    title: "Context7",
    subtitle: "upstash/context7",
    url: "https://github.com/upstash/context7",
    actionLabel: "Buka repo GitHub",
    description: "Server MCP dari Upstash yang menyuntikkan dokumentasi library dan API versi terbaru secara real-time langsung ke prompt AI coding."
  },
  {
    id: "hindsight",
    featured: false,
    episode: "Video Robo #1 · 3 Repo Agent",
    category: "AI Agent & Gateway",
    title: "Hindsight",
    subtitle: "hindsightai/hindsight",
    url: "https://github.com/hindsightai/hindsight",
    actionLabel: "Buka repo GitHub",
    description: "Sistem memori adaptif yang menyimpan pengalaman dan membentuk pola pikir agent agar makin pintar dari waktu ke waktu.",
    command: "npx skills add hindsightai/hindsight --skill hindsight-docs"
  },
  {
    id: "sellbird",
    featured: false,
    episode: "Video Robo #1 · 3 Repo Agent",
    category: "AI Agent & Otomasi",
    title: "Sellbird",
    subtitle: "ethanplusai/sellbird",
    url: "https://github.com/ethanplusai/sellbird",
    actionLabel: "Buka repo GitHub",
    description: "Platform sales outbound otomatis yang berjalan langsung menggunakan langganan Claude atau ChatGPT yang sudah dimiliki.",
    command: "git clone https://github.com/ethanplusai/sellbird.git"
  },
  {
    id: "archify",
    featured: false,
    episode: "Video Robo #1 · 3 Repo Agent",
    category: "Design with AI",
    title: "Archify",
    subtitle: "tt-a1i/archify",
    url: "https://github.com/tt-a1i/archify",
    actionLabel: "Buka repo GitHub",
    description: "Menyulap ide, rencana, atau arsitektur codebase menjadi 10 jenis diagram interaktif HTML.",
    command: "npx skills add archify.si --skill archify"
  }
];
