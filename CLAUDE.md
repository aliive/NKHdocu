# Questionnaire form for a luxury car dealership

## Context
- Client: a multi-brand luxury car importer/dealership in Iran (sells Lucano, Toyota, Mercedes-Benz and others). The team is building its brand identity, website and social media.
- This form gathers input from the company's managers (vision, positioning, competitors, customers, visual identity, website, social media, budget) before the brand guide and website requirements get written.
- The managers aren't technical, so the wording is simple formal Persian, and most questions are choice-based with examples.

## Brand structure (Dec 2026)
- The website and brand guide are for **Novin Khodro (نوین خودرو)**, a new parent brand. The team building it is the company's in-house team.
- Under it: **Arian Novin Asia** (arianovinasia.com, includes Lucano: lucano710.com) and **Shanderman Motor** (shandermanmotor.ir). A third branch is not decided yet.
- Shanderman's About page lists five dealerships under it: Tiva Khodro, Persia Khodro, Artaban, Ilia, Diyar Khodro (the owner's sketch showed three; to confirm). Its Products menu lists six dealerships including **Novin Khodro itself** (as a dealership under Shanderman), contradicting the sketch where Novin is the parent; Arian Novin Asia and Lucano are not in that menu. Structure to be confirmed with managers. Owner reports Shanderman's footer links, support/consultation forms and contact page are broken (no maintenance after launch).
- The Iranian sites block foreign IPs; review them from PDFs/screenshots the owner sends (stored in `docs/sites/`). Analyses: `docs/competitor-analysis.md` (foreign), `docs/own-sites-analysis.md` (subsidiaries).
- What Novin Khodro itself will do is not yet defined; section 1 of the form asks the managers.
- Don't ask managers things the in-house team already knows (current logo, existing sites/pages) or decides itself (content strategy, platforms, what not to post).
- The owner wants proposed question changes shown for approval before they go on the page.

## Files
- `index.html`: a standalone form that runs on GitHub Pages. It's RTL Persian and uses the Vazirmatn font (Google Fonts), dark luxury style. 30 questions in 7 sections. Drafts are kept in localStorage. "ثبت نهایی" POSTs the answers to Google Apps Script. "کپی همه پاسخ‌ها" copies the answers as text.
- `Code.gs`: a Google Apps Script web app that writes each submission as one row in a Google Sheet. The first submission also writes the header row (the question texts).
- `claude-version.html`: the original version that runs as an artifact on claude.ai and saves through the claude.ai `db` capability (it has an owner-only responses panel). It's here for reference only and doesn't run outside claude.ai.

## How it works
- The questions live in the `S` array inside the script. Each question has: `id`, `t` (text), `h` (hint), `ty` (none = textarea, `m` = multi-select, `r` = single-select, `s` = 5-point scale, `w` = three words, `c` = three competitors), `o` (options), `x` (an "other" field), `xl` (the "other" field's label), `sm` (single-line input).
- `allRows(collect())` returns 30 `[question, answer]` pairs. That's what gets sent to the script and becomes the sheet's columns. Changing the order or the number of questions changes the column order, so after a change start a new sheet (or clear the header row).
- The request is sent with `mode: "no-cors"` and `Content-Type: text/plain`, so the browser can't read the script's response. Success is assumed whenever `fetch` doesn't throw.

## Remaining tasks
1. Deploy `Code.gs` in Apps Script as a Web app (Execute as: Me, Access: Anyone) and put the resulting URL in `SCRIPT_URL` at the top of the script in `index.html`.
2. Create a GitHub repo, push `index.html`, and turn on GitHub Pages (main branch, root).
3. End-to-end test: submit once and check that a row was added to the sheet.
4. Test from Iran without a VPN: Google services and github.io may be restricted. If they don't work, the fallback is hosting on the company's own server with a simple endpoint (e.g. PHP that writes CSV, or a small Node service).
5. Restyle to match the reference site shandermanmotor.ir. Its colors and fonts are unknown so far; the current style is a guess.

## Notes
- Every value that comes from users is placed into the DOM with textContent or `esc()`. Keep it that way.
- No question is required (deliberately: non-technical managers abandon a form halfway when it is).
- Decision (Dec 2026): the owner reviewed Arian Novin Asia and Lucano sites and judged them not worth analysing; work focuses on the Shanderman site.
- Decision (Dec 2026): next work is fixing the Shanderman site (Novin-vs-Shanderman structure still undecided). Step 1 is getting the source code and hosting access. Iranian servers are unreachable from Claude's cloud environment, so code must come as an upload or a **private** GitHub repo (never this public repo); credentials never go in chat or a repo.
- Insight (Dec 2026): Western dealer groups (new + used car lots, big stock search, stable prices, online finance) are not a model for Shanderman. Shanderman aggregates authorized dealerships of new imported cars and its core content is sales terms/circulars (cash, staged payment) in a market where expensive cars are an asset and prices move fast. Use foreign sites only for UX patterns; main comparables should be Iranian sites (owner to name them and send PDFs).
- Done (Dec 2026): Iranian competitor review finished, see `docs/iran-competitors.md` (one-page summary at top). Only Mahdavi (Tabriz) and Autokhosravani (Tehran + Rasht branch) are true peers; the other sites are idea sources only. Six of eight sites were reviewed via ChatGPT and are unverified. Owner wants things kept simple: no over-complication.
