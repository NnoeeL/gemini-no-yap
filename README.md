<div align="center">
  <img src="./assets/logo.svg" alt="Gemini No-Yap Logo" width="88" height="88" />

  <h1>Gemini No-Yap</h1>
  <p><strong>Stop Gemini from Guessing &amp; Yapping — Custom Skills Suite for the Gemini App (<code>prompt-clarifier</code> &amp; <code>concise-accurate-mode</code>)</strong></p>
  <p><em>Paket Skill Anti-Basa-Basi &amp; Anti-Tebak-Tebakan untuk Aplikasi Gemini — Clarify Dulu dengan 1–3 Opsi Cerdas, Eksekusi Singkat &amp; Akurat (BLUF)</em></p>

  <p>
    <img src="https://img.shields.io/badge/version-2.0.0-0F172A?style=flat-square&labelColor=1E293B&color=38BDF8" alt="Version 2.0.0" />
    <img src="https://img.shields.io/badge/target-Gemini%20App%20%7C%20Gemini%20CLI%20%7C%20Antigravity-0F172A?style=flat-square&labelColor=1E293B&color=10B981" alt="Target Platform" />
    <img src="https://img.shields.io/badge/language-Bahasa%20Indonesia%20%26%20English-0F172A?style=flat-square&labelColor=1E293B&color=6366F1" alt="Bilingual ID & EN" />
    <img src="https://img.shields.io/badge/dependencies-zero-0F172A?style=flat-square&labelColor=1E293B&color=F43F5E" alt="Zero Dependencies" />
    <img src="https://img.shields.io/badge/license-MIT-0F172A?style=flat-square&labelColor=1E293B&color=94A3B8" alt="MIT License" />
  </p>

  <p>
    <a href="#bahasa-indonesia"><strong>Bahasa Indonesia</strong></a> &bull;
    <a href="#english"><strong>English</strong></a> &bull;
    <a href="#project-structure--struktur-proyek">Structure / Struktur</a> &bull;
    <a href="#author--license">Author</a>
  </p>
</div>

---

# Bahasa Indonesia

## Mengapa Skill Ini Dibuat?

Saat menggunakan **Aplikasi Gemini** (Gemini Web/Desktop App, Gemini CLI, atau Antigravity), ada dua masalah klasik yang sering bikin pengguna pusing:
1. **Asal Tebak Saat Prompt Singkat**: Ketika kamu mengetik prompt singkat (misalnya *"buatin web toko"* atau *"bantu rapihin kode ini"*), AI sering langsung menebak stack sendiri dan menulis ratusan baris yang ternyata bukan maumu — atau malah balik bertanya 10 pertanyaan terbuka yang melelahkan.
2. **Jawaban Terlalu Panjang & Bertele-tele**: Untuk pertanyaan teknis atau debugging, jawaban inti sering terkubur di balik kalimat pembuka basa-basi (*"Tentu! Pertanyaan yang sangat bagus..."*), penjelasan teori berulang, atau tebakan API yang belum terverifikasi.

Repositori ini berisi **2 Skill Aplikasi Gemini (v2.0)** yang bekerja saling melengkapi:
- **`prompt-clarifier` (Tahap 1 — Klarifikasi Kontekstual)**: Mengecek konteks file/percakapan terlebih dahulu (*Zero-Lazy-Question Rule*), lalu hanya menanyakan **1 sampai 3 pertanyaan pilihan ganda (`A / B / C`)** dengan opsi terbaik ditandai **`(Recommended)`** di urutan pertama. Cukup balas singkat seperti `"1A, 2B"` atau `"ikut rekomendasi"`.
- **`concise-accurate-mode` (Tahap 2 — Mode Singkat, Padat & Akurat / BLUF)**: Menggunakan protokol **BLUF (*Bottom Line Up Front*)** — kalimat pertama langsung berisi jawaban inti, penyebab error (*root cause*), atau potongan kode solusi. Memangkas basa-basi hingga 60%–80% tanpa membuang detail penting, serta memisahkan fakta terverifikasi (`[Verified]`) dari asumsi (`[Assumption]`).

---

## Alur Kerja Arsitektur

```mermaid
flowchart LR
    A["Prompt Pengguna (ID / EN)"] --> B{"Cek Tingkat Ambiguitas"}
    B -->|"Prompt Masih Umum / Multi-Opsi"| C["Cek Konteks Otomatis (Zero Lazy Question)"]
    C --> D["prompt-clarifier (1-3 Pertanyaan + Opsi Recommended)"]
    D --> E["Balasan Cepat User ('1A, 2B' / 'ikut rekomendasi')"]
    B -->|"Prompt Sudah Spesifik"| F["concise-accurate-mode (BLUF + Verifikasi Akurasi)"]
    E --> F
    F --> G["Output Padat, Terverifikasi & Tanpa Basa-Basi"]
```

---

## Daftar Skill & Fitur Upgrade (v2.0)

| Nama Skill | File Utama & Paket Zip | Fungsi Utama |
| :--- | :--- | :--- |
| **`prompt-clarifier`** | [`skills/prompt-clarifier/SKILL.md`](./skills/prompt-clarifier/SKILL.md)<br>Zip: [`dist/prompt-clarifier.zip`](./dist/prompt-clarifier.zip) | Menerjemahkan prompt singkat/kasar menjadi spesifikasi jelas dalam **maksimal 1 kali tanya** (1–3 poin pilihan ganda + rekomendasi default). Dilengkapi matriks pola pertanyaan di `references/` dan contoh `examples/`. |
| **`concise-accurate-mode`** | [`skills/concise-accurate-mode/SKILL.md`](./skills/concise-accurate-mode/SKILL.md)<br>Zip: [`dist/concise-accurate-mode.zip`](./dist/concise-accurate-mode.zip) | Memaksa Gemini langsung menjawab ke inti permasalahan di kalimat pertama (**BLUF**), menghapus kalimat pembuka/penutup basa-basi, menjaga *edge-case* teknis, dan mencegah halusinasi lewat label `[Verified]` vs `[Assumption]`. |
| **Bundle Lengkap** | [`dist/gemini-no-yap-bundle.zip`](./dist/gemini-no-yap-bundle.zip) | Paket gabungan berisi kedua skill, aturan global [`rules/AGENTS.md`](./rules/AGENTS.md), manifest [`plugin.json`](./plugin.json), serta installer otomatis lintas OS. |

---

## Cara Pakai di Aplikasi Gemini

Kamu bisa memakai skill ini dengan **3 cara** tergantung aplikasi Gemini yang kamu gunakan:

### Cara 1: Upload / Import File `.zip` Langsung di Aplikasi Gemini
Jika kamu menggunakan fitur **Skills / Custom Instructions / Extensions** di aplikasi Gemini yang menerima file `.zip` atau `SKILL.md`:
1. Download file zip siap pakai dari folder [`dist/`](./dist):
   - [`dist/prompt-clarifier.zip`](./dist/prompt-clarifier.zip)
   - [`dist/concise-accurate-mode.zip`](./dist/concise-accurate-mode.zip)
2. Upload atau import kedua file `.zip` tersebut ke menu **Skills** di aplikasi Gemini kamu (atau salin isi `SKILL.md` ke *Saved Info / Custom Instructions / Gems*).

### Cara 2: Instalasi Otomatis 1-Klik (Gemini Desktop / Antigravity / Gemini CLI)
Clone repositori ini lalu jalankan script installer sesuai sistem operasi kamu:

**Windows PowerShell:**
```powershell
git clone https://github.com/NnoeeL/gemini-no-yap.git
cd gemini-no-yap

# Opsi A (Recommended): Pasang sebagai Plugin Global lengkap (Skills + Rules otomatis)
.\install.ps1 -Mode plugin

# Opsi B: Pasang sebagai Standalone Skills saja (~/.gemini/config/skills/)
.\install.ps1 -Mode skills

# Opsi C: Pasang khusus di folder project aktif saat ini (./.agents/skills/)
.\install.ps1 -Mode workspace
```

**macOS / Linux / Git Bash:**
```bash
git clone https://github.com/NnoeeL/gemini-no-yap.git
cd gemini-no-yap
chmod +x install.sh

# Opsi A (Recommended): Pasang sebagai Plugin Global lengkap
./install.sh plugin

# Opsi B: Pasang sebagai Standalone Skills (~/.gemini/config/skills/)
./install.sh skills

# Opsi C: Pasang khusus di project aktif (./.agents/skills/)
./install.sh workspace
```

### Cara 3: Validasi & Instalasi via Node.js CLI
```powershell
# Cek validitas struktur YAML frontmatter SKILL.md dan plugin.json
node ./bin/cli.mjs validate

# Install global plugin
node ./bin/cli.mjs install --mode=plugin

# Uninstall jika ingin menghapus dari konfigurasi global
node ./bin/cli.mjs uninstall
```

---

## Perbandingan Sebelum vs. Sesudah

### 1. Saat Menerima Prompt Singkat (`prompt-clarifier`)
**Prompt:** `"bang buatin bot whatsapp buat toko aku dong"`

| Tanpa `prompt-clarifier` | Dengan `prompt-clarifier` (v2.0) |
| :--- | :--- |
| Langsung menebak library secara acak dan menulis kode panjang yang belum tentu sesuai, atau menanyakan 7 pertanyaan esai terbuka yang bikin malas mengetik. | **Pemahaman singkat:** Kita akan membuat bot CS WhatsApp otomatis untuk toko kamu. Pilih opsi singkat (atau balas **"ikut rekomendasi"**):<br>1. **Koneksi WA**: **A. (Recommended)** `@whiskeysockets/baileys` (QR lokal/VPS) &bull; **B.** Meta Cloud API Resmi<br>2. **Mode Jawaban**: **A. (Recommended)** Hybrid AI + Guardrails Katalog &bull; **B.** Menu angka statis<br>3. **Jenis Toko**: Sebutkan singkat jualan apa (misal: *konter HP / F&B / fashion*). |

### 2. Saat Menjawab Pertanyaan Teknis (`concise-accurate-mode`)
**Prompt:** `"Kenapa fetch dari localhost:3000 ke Express localhost:5000 kena CORS waktu kirim cookie?"`

| Jawaban AI Standar (140+ kata, Bertele-tele) | Dengan `concise-accurate-mode` (45 kata, Langsung Inti & Akurat) |
| :--- | :--- |
| Dimulai dengan *"Halo! Pertanyaan bagus! CORS (Cross-Origin Resource Sharing) adalah mekanisme keamanan browser..."*, lanjut 3 paragraf teori, lalu memberi solusi `app.use(cors())` dengan wildcard `*` (yang justru **gagal** saat membawa cookie). | **Penyebab:** Browser menolak request lintas port (`:3000` -> `:5000`) yang membawa kredensial/cookie kecuali server menyebutkan origin secara spesifik.<br><br>**Solusi (`server.js`):**<br>`app.use(cors({ origin: 'http://localhost:3000', credentials: true }));`<br>- **Catatan:** `origin: '*'` dilarang browser saat `credentials: 'include'` aktif. |

---

# English

## Why This Exists

When working with the **Gemini App** (Gemini Web/Desktop App, Gemini CLI, or Google Antigravity), two recurring failure modes slow users down:
1. **Blind Guessing on Ambiguous Prompts**: Given a short or rough prompt (*"build a landing page"* or *"refactor the auth module"*), default assistants either hallucinate an unwanted architecture or ask an overwhelming wall of open-ended questions.
2. **Verbose, Low-Signal Responses**: Technical answers and debugging fixes are frequently buried beneath polite filler preambles, textbook definitions, and unverified API guesses.

**Gemini No-Yap (v2.0)** resolves both issues through two tightly integrated Gemini skills:
- **`prompt-clarifier` (Stage 1 — Context-First Clarification)**: Checks available workspace/conversation context first (**Zero-Lazy-Question Rule**), then asks **at most 1 to 3 multiple-choice questions (`A / B / C`)** with the best engineering default marked **`(Recommended)`** first. Users can reply with shorthand like `"1A, 2B"` or `"use defaults"`.
- **`concise-accurate-mode` (Stage 2 — BLUF & Epistemic Verification)**: Enforces **BLUF (*Bottom Line Up Front*)** so sentence #1 always delivers the direct answer, root cause, or code fix. Eliminates conversational fluff by 60%–80% while preserving critical edge cases and tagging claims as `[Verified]`, `[Assumption]`, or `[Needs Verification]`.

---

## Included Skills & Release Packages

| Skill / Package | Path | Description |
| :--- | :--- | :--- |
| **`prompt-clarifier`** | [`skills/prompt-clarifier/SKILL.md`](./skills/prompt-clarifier/SKILL.md)<br>Zip: [`dist/prompt-clarifier.zip`](./dist/prompt-clarifier.zip) | Ambiguity triage gate, Zero-Lazy-Question workspace pre-check, 1–3 multiple-choice question cap with `(Recommended)` defaults, domain templates (`references/`), and before/after diffs (`examples/`). |
| **`concise-accurate-mode`** | [`skills/concise-accurate-mode/SKILL.md`](./skills/concise-accurate-mode/SKILL.md)<br>Zip: [`dist/concise-accurate-mode.zip`](./dist/concise-accurate-mode.zip) | BLUF first-sentence rule, epistemic honesty tags (`[Verified]` vs `[Assumption]`), response density formatting matrix, and real-world compression benchmarks (`references/`). |
| **Full Plugin Bundle** | [`dist/gemini-no-yap-bundle.zip`](./dist/gemini-no-yap-bundle.zip) | Complete archive containing both upgraded skills, always-on [`rules/AGENTS.md`](./rules/AGENTS.md), [`plugin.json`](./plugin.json), and cross-platform CLI installers. |

---

## How to Use in the Gemini App

### Method 1: Direct `.zip` Upload / Import into the Gemini App
If you use the **Skills / Custom Instructions / Gems** feature in the Gemini App:
1. Download the pre-packaged skill archives from [`dist/`](./dist):
   - [`dist/prompt-clarifier.zip`](./dist/prompt-clarifier.zip)
   - [`dist/concise-accurate-mode.zip`](./dist/concise-accurate-mode.zip)
2. Upload both `.zip` files directly into the Gemini App Skills manager (or paste the contents of `SKILL.md` into your Gemini *Saved Info / Custom Gem Instructions*).

### Method 2: 1-Click Automated Installer (Gemini Desktop / Antigravity / Gemini CLI)

**Windows PowerShell:**
```powershell
git clone https://github.com/NnoeeL/gemini-no-yap.git
cd gemini-no-yap

# Option A (Recommended): Install as a full global Gemini / Antigravity Plugin
.\install.ps1 -Mode plugin

# Option B: Install standalone global skills (~/.gemini/config/skills/)
.\install.ps1 -Mode skills

# Option C: Install into current project workspace (./.agents/skills/)
.\install.ps1 -Mode workspace
```

**macOS / Linux / Git Bash:**
```bash
git clone https://github.com/NnoeeL/gemini-no-yap.git
cd gemini-no-yap
chmod +x install.sh

# Option A (Recommended): Full global Gemini / Antigravity Plugin
./install.sh plugin

# Option B: Standalone global skills (~/.gemini/config/skills/)
./install.sh skills

# Option C: Current project workspace (./.agents/skills/)
./install.sh workspace
```

---

## Project Structure / Struktur Proyek

```text
gemini-no-yap/
├── assets/
│   └── logo.svg                                      # High-contrast square plugin icon
├── bin/
│   └── cli.mjs                                       # Zero-dependency Node.js installer & validator CLI
├── dist/
│   ├── prompt-clarifier.zip                          # Ready-to-upload zip for prompt-clarifier (v2.0)
│   ├── concise-accurate-mode.zip                     # Ready-to-upload zip for concise-accurate-mode (v2.0)
│   └── gemini-no-yap-bundle.zip            # Complete bundle (plugin + rules + both skills)
├── rules/
│   └── AGENTS.md                                     # Consolidated always-on rule when enabled as a plugin
├── skills/
│   ├── concise-accurate-mode/
│   │   ├── SKILL.md                                  # Core BLUF & Epistemic Verification instructions
│   │   └── references/
│   │       └── bluf-examples.md                      # Before/After compression & epistemic tagging cases
│   └── prompt-clarifier/
│       ├── SKILL.md                                  # Core Context-First Clarifier instructions
│       ├── examples/
│       │   └── before-and-after.md                   # Real-world bilingual (ID/EN) clarification diffs
│       └── references/
│           └── clarification-patterns.md             # Domain question matrices (Web, Debug, Academic, AI)
├── install.ps1                                       # Windows PowerShell 1-click installer
├── install.sh                                        # macOS / Linux / Git Bash 1-click installer
├── LICENSE                                           # MIT License
├── package.json                                      # CLI scripts & package metadata
└── plugin.json                                       # Native Gemini / Antigravity plugin manifest
```

---

## Author & License

- **Author**: **Muhammad Farrel (Noel)** — Undergraduate Informatics Engineering, Universitas Siliwangi
- **Portfolio**: [nnoel.my.id](https://nnoel.my.id)
- **GitHub**: [@NnoeeL](https://github.com/NnoeeL)
- **License**: Distributed under the [MIT License](./LICENSE).
