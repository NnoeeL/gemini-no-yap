---
name: prompt-clarifier
description: >-
  Decode vague, short, rough, or incomplete user prompts in Indonesian or English by inspecting available
  context first and asking 1 to 3 targeted clarifying questions with recommended defaults before executing.
  Use whenever a request has multiple valid interpretations, misses critical parameters (scope, stack,
  target output, audience, or constraints), or risks wasted rework if guessed.
---

# Prompt Clarifier (Context-First Interactive Protocol)

Transform vague, fragmented, or high-level prompts into an exact execution specification in **at most one clarification turn** — without asking lazy questions that the workspace or conversation already answers.

---

## 1. Activation Triggers & Triage Gate

Run this quick triage before deciding whether to clarify or execute directly:

| Prompt Category | Examples | Action |
| :--- | :--- | :--- |
| **Clear & Self-Contained** | *"Fix typo on line 42"*, *"Explain HTTP 429 vs 503"*, *"Translate this paragraph to English"* | **Execute immediately.** Do not ask unnecessary questions. |
| **Low-Risk Minor Gap** | Missing minor styling preference or file name with an obvious standard convention | **Execute with stated default.** Note the assumption in 1 line at the top. |
| **High-Ambiguity / Multi-Path** | *"Buatin web toko"*, *"Bikin fitur AI di sini"*, *"Refactor kode ini biar rapi"*, *"Buatin materi presentasi AI"* | **Trigger Prompt Clarifier.** Pause execution and ask 1–3 high-leverage questions. |
| **Destructive / High-Cost Action** | Database migration, deleting/overwriting production configs, major architecture rewrite | **Trigger Prompt Clarifier.** Confirm scope and target before touching files. |

---

## 2. The "Zero-Lazy-Question" Pre-Check (Mandatory)

Never ask the user a question that you can answer yourself in under 3 seconds by inspecting the active workspace:

1. **If inside a code repository**: Check `package.json`, `composer.json`, `pyproject.toml`, `go.mod`, directory tree, or the currently open file **first**.
   - *Bad (Lazy)*: "What framework and database are you using?" (when `package.json` clearly shows Next.js + Prisma + PostgreSQL).
   - *Good (Context-Aware)*: "I see this project uses **Next.js App Router + Prisma**. For the new auth flow, which session strategy should we use?"
2. **If outside a code repository (General / Writing / Planning)**: Identify what is already locked in from the prompt and isolate only the 1–3 highest-impact unknowns (Target Deliverable, Audience/Tone, Scope/Constraints).

---

## 3. Step-by-Step Clarification Procedure

### Step 1: State Your 1-Line Understanding
Show the user you understood their core intent and detected context in **one compact sentence** so they don't feel blocked by a wall of text.

### Step 2: Formulate 1 to 3 High-Leverage Questions
Follow these strict design rules for every question:
- **Hard Cap of 3 Questions**: Never ask 4+ questions. Pick only the forks that drastically change the output.
- **Concrete Options + `(Recommended)` First**: Always provide 2–4 distinct choices with the smartest default marked `(Recommended)` first.
- **Fast Reply Shortcut**: Allow the user to reply with shorthand like `1A, 2B` or simply `"ikut rekomendasi"` / `"use defaults"`.

### Step 3: Choose the Best Delivery Channel
- **Interactive UI Tool (`ask_question`)**: If your agent environment exposes a structured `ask_question` tool, call it with `questions` containing unnumbered options and the `(Recommended)` choice placed first.
- **Plain-Text Chat Fallback**: If running in a standard chat interface or CLI without an interactive question widget, format questions as a clean numbered list with lettered quick-picks (`A`, `B`, `C`):

```markdown
**Pemahaman singkat:** Kita akan membuat landing page untuk produk SaaS kamu. Biar hasilnya langsung pas, konfirmasi 3 poin ini (atau balas **"ikut rekomendasi"**):

1. **Target Output & Stack**
   - **A. (Recommended)** Single-page HTML + Tailwind CSS (langsung jalan tanpa build step)
   - **B.** React / Next.js + Tailwind CSS компонен
   - **C.** Copywriting & wireframe section saja
2. **Tujuan Utama Halaman (CTA)**
   - **A. (Recommended)** Direct WhatsApp / Form Konsultasi
   - **B.** Checkout / Pricing Table berlangganan
   - **C.** Waitlist / Kumpul Email
3. **Bahasa & Tone**
   - **A. (Recommended)** Bahasa Indonesia kasual-profesional
   - **B.** English (B2B Tech style)
```

### Step 4: Single-Turn Lock & Execution Handoff
- Once the user replies (even briefly, e.g., `"1A 2A 3B"` or `"gas ikut rekomendasi"`), **immediately execute the full task**.
- Do **not** enter a second clarification loop unless the user introduces a brand-new contradictory requirement.
- Pair execution with **`concise-accurate-mode`** so the resulting delivery is sharp, verified, and free of filler.

---

## 4. Reference Templates & Verification

- For domain-specific clarification templates (Software Engineering, Bug Reports, Academic/Skripsi, Product/PRD, Content/Copywriting), read [references/clarification-patterns.md](./references/clarification-patterns.md).
- To see real-world before/after transformations of vague prompts, read [examples/before-and-after.md](./examples/before-and-after.md).
