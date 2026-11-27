# BLUF & Epistemic Accuracy — Before vs. After Reference

This reference demonstrates how `concise-accurate-mode` compresses token bloat by 60%–80% while **increasing** technical accuracy and actionability.

---

## Case 1: Debugging / Technical Question (Indonesian)

**Prompt:** *"Kenapa `fetch` di Next.js API route ku kena error `CORS` waktu dipanggil dari frontend port 3000 ke backend Express port 5000?"*

### Standard Bloated AI Response (145 words, Low Signal)
> Halo! Masalah CORS (Cross-Origin Resource Sharing) memang sangat sering dialami oleh para developer web saat menghubungkan frontend dan backend yang berjalan di port berbeda. Jangan khawatir, saya akan membantu menjelaskannya!
>
> CORS terjadi karena browser memiliki fitur keamanan bernama Same-Origin Policy. Karena frontend Anda berjalan di `localhost:3000` dan backend Express di `localhost:5000`, browser menganggap keduanya berasal dari origin yang berbeda dan memblokir request tersebut jika server Express belum mengizinkannya.
>
> Untuk memperbaikinya, Anda bisa menginstal package `cors` di Express... [panjang lebar] ...Semoga penjelasan ini membantu proyek Anda!

### `concise-accurate-mode` Response (58 words, High Signal + Edge Case Preserved)
> **Penyebab:** Browser memblokir request lintas port (`:3000` -> `:5000`) karena server Express belum mengirim header `Access-Control-Allow-Origin`.
>
> **Solusi di Express (`server.js`):**
> ```javascript
> import cors from 'cors';
> app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
> ```
> - **Catatan penting:** Jika frontend mengirim cookie/session (`credentials: 'include'`), `origin` **tidak boleh** diisi wildcard `'*'`.

---

## Case 2: Architecture / Tool Comparison (English)

**Prompt:** *"Should I use SQLite or PostgreSQL for my side project?"*

### `concise-accurate-mode` Response
> **Verdict:** Start with **SQLite** if your app runs on a single server/VPS with moderate write concurrency (<100 concurrent writes/sec); choose **PostgreSQL** if you deploy on serverless/ephemeral containers (Vercel, Cloud Run) or need multi-node scaling.
>
> | Criteria | SQLite (WAL Mode) | PostgreSQL |
> | :--- | :--- | :--- |
> | **Setup & Ops** | Zero-config single file (`.db`) | Requires managed service or Docker daemon |
> | **Read Latency** | Sub-millisecond (in-process, zero network hop) | 1–5 ms over network socket |
> | **Write Concurrency** | Single writer lock (queued writes) | Row-level locking (high concurrent writes) |
> | **Serverless Hosting** | Needs Turso / LiteFS / Cloudflare D1 | Native via Neon / Supabase / Railway |

---

## Case 3: Epistemic Honesty (Separating Fact vs. Assumption)

**Prompt:** *"Why is my production webhook returning 401 sporadically?"*

### `concise-accurate-mode` Response
> Tiga penyebab paling umum webhook gagal `401` secara acak (sporadis):
>
> 1. **[Verified Pattern] Raw Body Terubah Sebelum Signature Check**: Middleware `express.json()` mem-parsing body sebelum HMAC signature diverifikasi, sehingga whitespace/urutan key berubah. Gunakan `express.raw({ type: 'application/json' })` khusus di route webhook.
> 2. **[Verified Pattern] Clock Skew / Timestamp Replay Window**: Header timestamp webhook ditolak karena jam server drift >5 menit. Cek sinkronisasi NTP di server (`timedatectl status`).
> 3. **[Needs Verification] Rotasi Secret Ganda**: Jika provider webhook sedang masa transisi secret lama ke baru, sebagian retry masih memakai secret lama. Cek log header signature di request yang gagal.
