# Prompt Clarifier — Before & After Examples

## Example 1: Vague Coding Request (Indonesian)

**User Prompt:**
> "bang buatin bot whatsapp buat toko aku dong"

### Weak Response (Guessing Blindly or Asking Lazy Open Questions)
> "Tentu! Saya bisa membantu Anda membuat bot WhatsApp. Sebelum mulai, bisa jelaskan lebih detail toko Anda jualan apa, mau pakai library apa, database apa, fitur apa saja yang diinginkan, dan hosting di mana?"
*(Problem: Too open-ended, no recommended defaults, forces the user to type a long essay.)*

### Upgraded `prompt-clarifier` Response
> **Pemahaman singkat:** Kita akan membuat bot Customer Service WhatsApp otomatis untuk toko kamu.
>
> Biar arsitekturnya langsung pas, pilih opsi singkat di bawah (atau balas **"ikut rekomendasi"**):
>
> 1. **Koneksi WhatsApp**
>    - **A. (Recommended)** `@whiskeysockets/baileys` (Node.js, gratis tinggal scan QR di laptop/VPS)
>    - **B.** Meta WhatsApp Cloud API Resmi (Webhook, butuh akun Meta Business)
> 2. **Mode Jawaban Bot**
>    - **A. (Recommended)** Hybrid AI + Guardrails (Groq/Gemini untuk jawab katalog & FAQ toko + filter anti-topik di luar toko)
>    - **B.** Menu Angka / Keyword Statis (`Ketik 1 untuk Harga`, tanpa AI)
> 3. **Jenis Toko & Data Katalog**
>    - Sebutkan singkat toko kamu jual apa (misal: *konter servis HP / fashion / F&B*), nanti aku buatkan struktur katalog JSON-nya sekalian.

---

## Example 2: Ambiguous Refactor Request Inside an Existing Repo (English)

**User Prompt:**
> "clean up the auth module and make it production ready"

### Upgraded `prompt-clarifier` Response (After auto-checking `package.json` & `src/auth/`)
> **Quick summary:** I inspected `src/auth/` (Express + JWT in localStorage with plain bcrypt checks).
>
> Before I refactor, confirm which scope you want (or reply **"use defaults"**):
>
> 1. **Token Storage & Session Security**
>    - **A. (Recommended)** Switch to `HttpOnly` secure cookies + short-lived access token & refresh rotation
>    - **B.** Keep current `Authorization: Bearer` header format, just harden validation & expiry
> 2. **Rate Limiting & Input Validation**
>    - **A. (Recommended)** Add Zod schema validation + login brute-force rate limiter
>    - **B.** Refactor code structure & error handling only (no new middleware)
> 3. **Backward Compatibility**
>    - **A. (Recommended)** Keep existing `/api/auth/login` and `/api/auth/register` response shapes intact
>    - **B.** Standardize to a new envelope format (`{ success, data, error }`)
