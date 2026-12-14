# Judo Study & Training App — Design

## Why
The user trains judo and wants to (1) become a better judoka and (2) learn the
terminology, techniques, history and culture of judo thoroughly. Built for one
person (the user), used on their phone around training.

## Goals
- Know every technique: Japanese name, meaning, pronunciation, group, how it's done.
- Remember it long-term (spaced-repetition flashcards + quizzes).
- Connect study to real training (journal → review nudges, belt checklist).
- Understand where judo comes from: history timeline and culture/etiquette.

## Non-goals (for v1)
- No accounts, cloud sync, social features or video hosting.
- Not a replacement for a coach: video grading measures body mechanics only
  (no partner kuzushi, grip pressure or live timing).
- Video analysis is v2, not v1.

## Anti-goals
- Wrong or invented technique info. Names and classifications must follow the
  Kodokan / IJF lists; history dates must be checked against reliable sources.
- A cluttered app that's slow to use in the 2 minutes after a session.

## Approach (approved)
Mobile-friendly web app (installable PWA), data stored on the device
(localStorage/IndexedDB), works offline. Alternatives considered: native app
(slower to build, needs app store) and a spreadsheet/Anki deck (no journal,
timeline or belt tracking). PWA chosen: fast to build, works on any phone.

## Sections
1. **Technique Library** — Nage-waza (te / koshi / ashi / sutemi: ma & yoko)
   and Katame-waza (osaekomi / shime / kansetsu). Card: Japanese name, kanji,
   English meaning, pronunciation, group, key points (kuzushi, tsukuri, kake),
   common mistakes, optional video link the user adds, "my notes".
   **Swipe schematics:** 4–6 swipeable frames per technique following
   Grip → Kuzushi → Tsukuri → Kake → Finish. **Coach card layout (chosen):**
   each frame = side-on body view (solid figures, near limbs solid / far limbs
   shaded, red grip dots, red force arrows) + small top-down footwork map with
   numbered foot steps + 3 checkpoints. Tori wears a **black gi** (the user's),
   uke white; gi colour is a setting (black/white/blue). v1 ships schematics for a starter set (o-goshi,
   ippon seoi-nage, osoto-gari + rest of Gokyo group 1), more added over time.
2. **Terms Dictionary** — dojo, referee, scoring, etiquette and body/position terms.
3. **Flashcards & Quiz** — spaced repetition (SM-2 style). Modes: name→meaning,
   description→name, "which group?", terms. Filter by section/belt.
4. **Belt Tracker** — grading syllabus checklist. (Builder's call: ship a
   generic Kodokan-gokyo-based progression, editable, since syllabi vary by
   country/club.)
5. **Training Journal** — per session: date, what was drilled, randori notes,
   coach corrections, techniques tagged; tagged techniques get pushed into review.
6. **History Timeline** (new) — scrollable timeline from jujutsu roots and
   Kano Jigoro (b. 1860) through the Kodokan (1882), the Gokyo, Kano's
   principles, IJF founding (1951), Olympic debut (Tokyo 1964), women's judo,
   blue judogi, modern rule changes and the mixed team event. Each event: date,
   title, short story, why it matters.
7. **Culture** (new) — principles (Seiryoku Zen'yo, Jita Kyoei), etiquette
   (rei, dojo manners, tying the obi), the belt system, kata overview, and
   quiz questions drawn from history/culture.

8. **Shadow Video Grading (v2)** — user records shadow uchikomi on their phone.
   On-device pose estimation (e.g. MediaPipe Pose, 33 keypoints) extracts joint
   positions per frame. **Golden rep:** user records one rep their coach
   approves as the reference per technique. Each new rep is time-aligned to the
   golden rep (dynamic time warping on joint angles) and scored on: hip height
   / knee bend, hip & shoulder rotation, pulling-hand path, posture and balance
   at finish, speed and rep-to-rep consistency. Output: overall grade + specific
   feedback per phase ("hips 15 cm higher than golden rep at tsukuri").
   Video is processed on-device and never uploaded. Starts with the same 3
   throws as the schematics.

## Phasing
- **v1:** sections 1–7 including swipe schematics.
- **v2:** shadow video grading.

## Visual style (chosen: B · Traditional Dojo)
Dark wood header/nav `#3b2516`, paper background `#f3ead8`, cards `#fbf5e8`
with `#d9c6a3` borders, red accent `#b3261e`, ink text `#2a1d14`, serif
headings (Georgia-style), small radii (6px), red rule under the header.
Schematic stage stays light so the black-gi figure reads clearly.
Reference: `docs/style-mockups.html` (option B), `docs/schematic-mockups.html`.

## Left to the builder
Fine UI details within the chosen style, spaced-repetition tuning, data schema, content wording
(fact-checked).
