# learn_arabic

SkillDev Academy "Quran Mastery 180" course. Master prompt in MASTER_PROMPT.md. First version: listening and spelling practice.

## Run locally

    python3 -m http.server 8090 --bind 127.0.0.1

Open http://localhost:8090. Plain HTML, CSS and JavaScript; no build step.

## Audio and text

- Text, word audio and meanings come from api.quran.com; ayah audio from verses.quran.com (Alafasy). Internet is required.
  The API sends a deprecation header: https://api-docs.quran.foundation/docs/quickstart/migration/
- Letter names use the browser's Arabic computer voice until recorded (an exception to MASTER_PROMPT.md, at the owner's request). Letter vowel sounds: Hijaiyah dataset, CC BY 4.0, unverified.

## Not yet covered from MASTER_PROMPT.md

React/TypeScript build, months 3-6 of the curriculum, Makhraj diagrams, Sifat, Tajweed, assessments, Indo-Pak script,
teacher review workflow. Content has not been reviewed by a Quran teacher.

## Publishing

Live address: https://quran.skilldev.org/ (GitHub Pages, branch `main`, folder `/`; a private repository needs a paid plan).
DNS record at skilldev.org: `CNAME  quran  mahbub06ru4.github.io`

## Teacher recordings

1. The teacher opens `record.html` (needs https or localhost), records, enters their name and downloads the ZIP.
   Recordings stay in that browser until downloaded.
2. Unzip into this folder so the files land in `audio/letters/`. Listen to them, set `"verified": true` in
   `manifest.json` only after a qualified teacher has checked them, then commit and push.
