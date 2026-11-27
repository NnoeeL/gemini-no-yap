# Clarification Patterns & Domain Templates

Use these domain-specific matrices when formulating your 1 to 3 clarifying questions. Always adapt options to the context already discovered in the workspace.

---

## 1. Software Development & New Feature Requests

When a user says: *"Buatin web / aplikasi X"*, *"Tambah fitur Y"*, *"Create a dashboard for Z"*

| Dimension | Question Template (ID) | Question Template (EN) | Smart Default `(Recommended)` |
| :--- | :--- | :--- | :--- |
| **Architecture / Stack** | Mau dibuat pakai stack apa? | Which stack or runtime should we target? | Match existing repo stack; if empty folder, HTML/Vite/Tailwind for UI or Node/Python for script |
| **Scope / Persistence** | Data disimpan di mana? | How should data be stored? | LocalStorage / SQLite / JSON mock for fast prototype; PostgreSQL / Firebase for production |
| **UI / Auth Boundary** | Perlu sistem login sekarang atau fokus fitur utama dulu? | Include authentication now or focus on core workflow first? | Focus on core workflow first without auth bloat |

---

## 2. Debugging & "Fix This" Requests

When a user says: *"Kok error ya?"*, *"Benerin yang salah"*, *"It doesn't work"* (and no error log or active file is obvious):

1. First check active files, terminal output, and `git status -sb` / `git diff`.
2. If the target bug is still ambiguous, ask:
   - **1. Lokasi / Gejala Error**: Error muncul saat menjalankan perintah apa atau di halaman mana? *(Sertakan potongan pesan error jika ada)*
   - **2. Perilaku yang Diharapkan**: Hasil akhir yang seharusnya muncul seperti apa?

---

## 3. Writing, Presentations, Academic / Skripsi & Documentation

When a user says: *"Buatin materi tentang X"*, *"Bantu tulis bab pendahuluan"*, *"Write a report on Y"*

| Dimension | Options to Offer |
| :--- | :--- |
| **Deliverable Format** | **A. (Recommended)** Structured outline + key talking points • **B.** Full ready-to-read prose/essay • **C.** Slide-by-slide presentation deck script |
| **Audience & Tone** | **A. (Recommended)** Practical & clear (general professional/student) • **B.** Formal academic (citations & methodology focus) • **C.** Executive summary (1-page decision brief) |
| **Depth / Length** | **A. (Recommended)** Compact & high-signal (500–800 words) • **B.** Deep dive (1,500+ words with examples) |

---

## 4. Data Analysis, Automation & AI Integration

When a user says: *"Otomatisin proses ini"*, *"Pasang AI buat jawab chat"*, *"Analyze this data"*

| Dimension | Options to Offer |
| :--- | :--- |
| **Execution Environment** | **A. (Recommended)** Local script (Node.js / Python CLI) • **B.** Serverless / Webhook API (Cloudflare Workers / Next.js API) • **C.** Browser Extension / Frontend Widget |
| **AI / API Provider** | **A. (Recommended)** Dual-Provider (Groq fast primary + Gemini fallback + offline demo mode) • **B.** Single provider (OpenAI / Gemini / Claude) • **C.** 100% Rule-based / Local model |
| **Input / Output Format** | **A. (Recommended)** JSON / Markdown report • **B.** CSV / Excel export • **C.** Direct database / API mutation |

---

## 5. Anti-Patterns to Avoid

1. **The Interrogation Wall**: Asking 6–10 open-ended questions without options. Users abandon long questionnaires.
2. **The Open-Ended Trap**: Asking *"Can you tell me more about your project?"* instead of giving concrete A/B/C forks.
3. **The Parrot Question**: Re-asking something the user already specified in the prompt (e.g., asking for the language when the user wrote *"buatin script Python..."*).
4. **Infinite Clarification Loops**: Asking follow-up questions after the user already answered the first round. Lock in and build!
