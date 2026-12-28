# IIDVLMS — Driving Theory Exam Portal

Responsive bilingual (Arabic RTL / English LTR) web portal for the driving theory exam, built as the online exam module of IIDVLMS (Intelligent Integrated Driving & Vehicle License Management System).

## Live Demo
- Portal URL: https://jaafarmaatouk.github.io/IIDVLMS-Theory-Portal/

## Features
- 100 Unique Questions with inline SVG road signs and dashboard/mechanics visuals:
  - 50 Traffic Signs & Rules (signs_score: 0–50)
  - 50 Vehicle Mechanics & Maintenance (mechanics_score: 0–50)
- Scoring & Validation: 1 point per question, total out of 100, passing mark 60 / 100.
- Bilingual Support: Instant switching between Arabic (RTL) and English (LTR).
- Responsive Layout: 3 columns on desktop, 2 columns on tablet, and 1 column on mobile.
- Database Sync: Submits exam results directly to Supabase (PostgreSQL REST API) with retry handling and client-side validation.

## Tech Stack
- Frontend: HTML5, CSS3, Vanilla JavaScript, Inline SVG
- Hosting: GitHub Pages
- Cloud Bridge / Backend: Supabase (public.online_exam_results)
- Desktop Companion App: IIDVLMS (C# .NET Framework 4.7.2, Windows Forms, SQL Server)

## Project Structure
- index.html — Page layout and bilingual UI containers
- style.css — Responsive grid (3 / 2 / 1) and RTL/LTR styling
- questions.js — 100-question bank (AR/EN text + inline SVG graphics)
- app.js — Exam logic, scoring, language toggle, and Supabase REST submission
- config.js — Supabase URL, publishable client key, table name, and pass mark

## Database Integrity & Security
Data integrity is enforced at the database level on public.online_exam_results:
- CHECK constraints: non-empty national_no, signs_score (0–50), mechanics_score (0–50), correct_count (0–100), total_score = signs_score + mechanics_score, total_score = correct_count, and passed = (total_score >= 60).
- Index: idx_online_exam_results_lookup on (national_no, is_consumed, submitted_at DESC) for fast lookup by the desktop app.
- Row Level Security (RLS):
  - INSERT: requires is_consumed = FALSE and linked_appointment_id IS NULL.
  - UPDATE: one-way consumption transition (is_consumed = FALSE → TRUE with a non-null linked_appointment_id).

> **Note on config.js:** Because GitHub Pages serves static files, config.js holds only the publishable Supabase client key designed for browser use. Write integrity is enforced via PostgreSQL CHECK constraints and RLS policies.
