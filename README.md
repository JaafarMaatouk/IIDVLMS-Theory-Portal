# IIDVLMS — Driving Theory Exam Portal

**Live Demo:** https://jaafarmaatouk.github.io/IIDVLMS-Theory-Portal/

A bilingual (Arabic / English), responsive web portal built as part of **IIDVLMS** (Intelligent Integrated Driving & Vehicle License Management System). Applicants can take the official theoretical driving exam from any browser or mobile device, while results sync automatically with the companion C# desktop application (`IIDVLMS-Desktop-App`) through a **Supabase (PostgreSQL) cloud bridge**.

---

## Key Features

### 1. Exam Engine & Instant Grading
* **100 Unique Questions:** 50 Traffic Signs & Rules + 50 Vehicle Mechanics & Maintenance (1 point per question; **passing score: 60 / 100**).
* **Embedded Inline SVG Visuals:** Crisp, resolution-independent vector graphics with no external image dependencies.
* **Full Bilingual Support (AR / EN):** Instant toggling between Arabic (`RTL`) and English (`LTR`) across all questions, options, instructions, modals, and status messages.
* **Responsive Grid Layout:** Displays **3 questions per row** on desktop/laptop, **2** on tablet, and **1** on mobile.
* **Unanswered Question Validation:** Blocks submission if any question is left blank, displays the exact remaining count, highlights unanswered cards in amber, and smoothly scrolls (`scrollIntoView`) to the first unanswered item.
* **Instant Grading & Review:** Shows total score, section breakdown (Signs `/50`, Mechanics `/50`), pass/fail status, and highlights correct and incorrect answers after submission.

### 2. Pre-Exam Instructions, Timer & Anti-Cheat Integrity
* **Instructions & Warnings Card:** Displayed alongside the National Number entry form and dynamically populated from `config.js` so applicants read the rules, duration, and violation limits before starting.
* **National Number Privacy:** Empty input field with clean placeholders (`Please enter your national number` / `أدخل الرقم الوطني`) and `autocomplete="off"` to prevent cached numbers from appearing on shared center PCs.
* **Configurable Countdown Timer (30 min default):** Adjustable from a single line in `config.js`. Starts upon clicking **Start Exam** and tracks real elapsed time (`Date.now()`) to avoid browser throttling drift, turning amber in the last **5 minutes** and pulsing red in the final **60 seconds**.
* **Two-Option Timeout Handling (`00:00`):** Freezes all inputs immediately and presents two actions:
  1. **Lock Exam Without Sending** (no record sent to Supabase).
  2. **Submit Current Answers & Close** (unanswered questions count as `0`).
* **Fullscreen Mode & Safe Exit:** Enters fullscreen automatically on exam start, **automatically restores the normal window** on lock or timeout submit, and provides explicit **Return to Normal Screen** buttons after completion or locking so browser tabs and window controls reappear cleanly.
* **3-Violation Monitoring System:** Tracks tab switching (`visibilitychange`), window focus loss / `Alt+Tab` (`blur`), and exiting fullscreen (`fullscreenchange`) with a configurable cooldown (`1200 ms`) to prevent double-counting a single action. Displays custom in-page warning modals on violations **1** and **2**, and **permanently locks the exam without sending** on violation **3**.
* **Browser Input Restrictions:** During active exams only, disables right-click, copy/cut/paste, text selection inside the exam area, common shortcuts (`F12`, `Ctrl/Cmd+Shift+I/J/C`, `Ctrl/Cmd+U/C/V/X/S/P/A/R`, `F5`), and triggers a `beforeunload` warning when attempting to close or refresh the tab.

### 3. Cloud Sync with the Desktop Application
* **Automatic `REST API` (`PostgREST`):** Submits results via `POST` (`JSON`) to `public.online_exam_results` in Supabase with `is_consumed = false`.
* **One-Time Result Consumption:** The desktop application fetches the latest pending result by National Number (`GET`) and marks it as consumed (`PATCH` setting `is_consumed = true`, `linked_appointment_id`, and `consumed_at`) only after the officer saves the test in SQL Server, preventing duplicate reuse.
* **Network Failure Recovery:** Displays clear sync status feedback and a **Retry Send** button if the request fails due to connectivity issues.

---

## Architecture (Cloud Bridge Pattern)

Because the core desktop app connects to a local `SQL Server` database (`IIDVLMS_DB`) while this portal is hosted statically on **GitHub Pages**, **Supabase (`PostgreSQL`)** acts as a lightweight staging bridge:

```text
[Applicant — Web Portal / GitHub Pages]
        │  POST (JSON + apikey)
        ▼
[Supabase — PostgreSQL / PostgREST: public.online_exam_results]
        │  1) GET   (national_no + is_consumed=false)
        │  2) PATCH (is_consumed=true, linked_appointment_id, consumed_at)
        ▼
[Officer — Desktop App: C# .NET Framework 4.7.2 + SQL Server]
```

---

## Database Security & Data Integrity (Supabase)

* **`CHECK` Constraints:** Enforced at the PostgreSQL level to guarantee non-empty `national_no`, valid section ranges (`0–50`), `total_score = signs_score + mechanics_score = correct_count`, and `passed = (total_score >= 60)`.
* **Composite Lookup Index (`idx_online_exam_results_lookup`):** Indexed on `(national_no, is_consumed, submitted_at DESC)` to match desktop lookup queries.
* **Row Level Security (`3 RLS Policies`):**
  * **`INSERT`:** Forces every new web submission to start with `is_consumed = FALSE` and `linked_appointment_id IS NULL`.
  * **`SELECT`:** Allows pending result retrieval by the desktop client.
  * **`UPDATE`:** Enforces a one-way transition from `is_consumed = FALSE` to `TRUE` only when `linked_appointment_id` is supplied.
* **Client Key Scope:** Uses only the RLS-restricted public key (`sb_publishable_...`). Secret keys (`secret` / `service_role`) are never stored in client code or committed to the repository.

---

## Configuration (`config.js`)

All portal and security parameters can be adjusted from `config.js` without modifying application logic:

| Key | Default | Description |
| :--- | :---: | :--- |
| `SUPABASE_URL` | Supabase project URL | Base URL of the cloud project |
| `SUPABASE_KEY` | `sb_publishable_...` | Public publishable key scoped by RLS policies |
| `TABLE_NAME` | `online_exam_results` | Target Supabase table name |
| `PASS_SCORE` | `60` | Minimum passing score out of 100 |
| `EXAM_DURATION_MINUTES` | `30` | Exam time limit in minutes (updates timer and instructions automatically) |
| `WARNING_MINUTES` | `5` | Remaining minutes threshold for the amber timer warning |
| `MAX_VIOLATIONS` | `3` | Maximum violations before locking the exam |
| `VIOLATION_COOLDOWN_MS` | `1200` | Cooldown window (ms) preventing duplicate violation counts |
| `ENABLE_FULLSCREEN` | `true` | Automatically request fullscreen mode on exam start |
| `ENABLE_ANTI_CHEAT` | `true` | Enable tab, window blur, and fullscreen-exit monitoring |
| `ENABLE_BLOCK_SHORTCUTS` | `true` | Disable right-click, copy/paste, and shortcuts during active exams |

---

## Project Structure

```text
IIDVLMS-Theory-Portal/
├── index.html      # Page layout, instructions card, top bar, and modals
├── style.css       # Responsive grid (3/2/1), RTL/LTR styles, timer & modal UI
├── questions.js    # 100-question bilingual bank with inline SVG diagrams
├── app.js          # Exam state, timer, fullscreen, anti-cheat, validation & sync
├── config.js       # Centralized Supabase, timer, and anti-cheat configuration
├── .gitignore      # Excludes local editor settings (.vscode/)
└── README.md       # Project documentation
```

---

## Tech Stack

* **Frontend:** HTML5, CSS3 (Grid / Flexbox), Vanilla JavaScript (ES6+), Inline SVG
* **Cloud Staging & API:** Supabase (PostgreSQL, PostgREST, Row Level Security)
* **Hosting & CI/CD:** GitHub Pages (`pages build and deployment` via GitHub Actions)

---

## Running Locally

No build tools or package managers are required:
1. Open the `IIDVLMS-Theory-Portal` folder in **VS Code**.
2. Launch `index.html` using the **Live Server** extension.
3. Push changes to the `main` branch to update the live GitHub Pages deployment automatically (usually within ~1 minute).

---

## Known Limitations & Future Improvements

* **Server-Side Grading:** For production government deployments, score calculation and database insertion should move to a **Supabase Edge Function** or dedicated backend so correct answers are never exposed to the browser.
* **OS-Level Lockdown:** Standard web browsers prevent web pages from disabling the window close button (`X`) or OS shortcuts such as `Alt+Tab`. For exam center terminals, run this portal inside **Kiosk Mode**, **Safe Exam Browser (SEB)**, or an embedded **`WebView2`** control within the `IIDVLMS` desktop application.

---

## Author

**Jaafar Nazem Maatouk** (`@JaafarMaatouk`) — Faculty of Informatics Engineering, Al-Sham Private University (ASPU)
Companion Desktop Repository: `IIDVLMS-Desktop-App`
