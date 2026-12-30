# GRYFFLIX — Gryffindor Edition

A custom **Netflix-style** tribute website themed in **Gryffindor crimson & gold** designed as a complete cinematic story for her.

## Experience Flow

1. **Opening — Sealed Letter:** A dark candlelit envelope with her name and an interactive crimson-and-gold wax seal she taps to break open.
2. **Profile Screen — "Who dares to enter?":** A single Gryffindor profile card featuring her name and portrait.
3. **Candlelit Gold Hero Banner:** Designed for your best looping video together (`hero.video`) with burnished gold typography and flickering candlelight glow.
4. **Custom Rows:**
   - **First Spells** — early days
   - **Memories Under Enchantment** — photos
   - **Mischief Managed by Us** — your inside jokes
5. **Finale — Locked "Restricted Section":** Protected by a special date only the two of you know (`restrictedSection.secretDate`), unlocking your personal video message (`restrictedSection.videoMessage.src`).

## How to Personalize in 2 Minutes

1. **Drop your photos and videos into `media/`:**
   - Best hero video together → e.g. `media/our-best-video.mp4`
   - Her profile portrait → e.g. `media/her-portrait.jpg`
   - Personal Restricted Section video message → e.g. `media/secret-message.mp4`
   - Photos & inside-joke clips → any `.jpg`, `.png`, `.webp`, `.mp4`, `.webm`, `.mov`

2. **Open `js/data.js` and edit these sections:**
   - `openingLetter.recipientLine` — her name/nickname shown on the sealed envelope
   - `profileScreen.profile` — her name and portrait image for *"Who dares to enter?"*
   - `hero.video` — set to `"media/our-best-video.mp4"` (plays muted loop with sound toggle!)
   - `catalog` — swap photos, videos, titles, and inside jokes for each row
   - `restrictedSection.secretDate` — your secret date (accepts `DD/MM/YYYY`, `DD-MM-YYYY`, or `DDMMYYYY` automatically — demo default is `14/02/2024`)
   - `restrictedSection.videoMessage.src` — set to `"media/secret-message.mp4"`

3. **Preview:** Just double-click `index.html` (or drag the folder onto [Netlify Drop](https://app.netlify.com/drop) to share it as a live link!). Use the **Replay Opening** button in the footer anytime to test the sealed letter and profile screen again.
# gryffindor-flix
