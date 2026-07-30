# Ruqayah's Birthday Page — Setup Guide

Everything below is written so you can do it without touching much code.

## 1. Add her photo (the big circle photo)
Save a photo as **her.jpg** and put it in the `images/` folder.
- Path: `images/her.jpg`
- Square-ish photos crop best (it displays as a circle).
- Until you add it, a heart icon shows instead — nothing breaks.

## 2. Add your memory photos (the "Our Memories" gallery)
There are 6 photo slots. Save your photos as:
```
images/memory1.jpg
images/memory2.jpg
images/memory3.jpg
images/memory4.jpg
images/memory5.jpg
images/memory6.jpg
```
Then open `index.html`, find the `<!-- MEMORIES GALLERY -->` section, and edit the caption text inside each `<figcaption>` to say what that memory actually is.

Want more or fewer than 6? Copy or delete one whole `<figure class="polaroid ...">...</figure>` block. There are `.rot-1` through `.rot-6` classes for a natural scattered look — reuse them in any order.

## 3. Add background music
Put your song file here:
```
music/song.mp3
```
A couple of notes on this:
- I can't include a real copyrighted song file for you — you'll need to supply the mp3 yourself (a song you own, or a track from a royalty-free music site like Pixabay Music or Chosic).
- Browsers block audio from auto-playing with sound until the visitor taps/clicks something on the page — this is normal, not a bug. The page starts the music on the first click anywhere, and there's also a floating music-note button (bottom-right) so she can turn it on/off herself.

## 4. Personalize the letter
The letter isn't one long block anymore — when the envelope opens, it fans out into a handful of small notes she can drag around and read one at a time, ending on a polaroid.

Open `index.html` and find `<!-- Stage 2: love notes fan out -->`. Each note is one block:
```html
<div class="love-letter-note draggable-note" data-fan="0">
    <button class="closeNote" title="Close"><i class="fa-solid fa-xmark"></i></button>
    <p>Your text here.</p>
</div>
```
Just rewrite the text inside each `<p>`. There are 5 notes total (4 text notes + 1 polaroid note using `images/letter-photo.jpg`) — add, remove, or reorder them freely; `spawnNotes()` in `script.js` has a matching `fanOffsets` array that positions up to 5 notes, so if you add a 6th you'll want to add one more `{ dx, dy, rot }` entry there too.

The polaroid note also has a live, ticking counter — "X years, Y months, Z days" plus a running clock — counting up from the moment you fell for her. To change the date, open `script.js` and edit this line near the top:
```js
const loveStart = new Date(2019, 7, 20, 10, 45, 0); // year, month (0=Jan), day, hour, minute, second
```
Careful: the month is 0-indexed, so August is `7`, not `8`. It's already set to Aug 20, 2019, 10:45 AM.

Also in `script.js`, right at the top:
```js
let dobText = "23rd July";
```
That's the little date pill shown under the title — change it to her actual birthday.

I wrote a full draft already, styled around a long-distance, "counting down to see you" feeling — but it's yours to rewrite. The more specific and *you* it is (an inside joke, how you met, a real memory), the more it'll land. Happy to help you rewrite it if you tell me more about the two of you.

## 5. The "do you have time?" gate
Before the envelope even shows up, she's asked if she has a few minutes to read it. If she taps **"Not right now,"** she gets a gentle message instead of the letter, asking her to come back later. You can edit either message in `index.html`:
- The question: search for `gate-question`
- The "come back later" message: search for `comeback-text`

## 6. Preview it
Just double-click `index.html` to open it in a browser. When you're happy with it, upload the whole folder to something like GitHub Pages, Netlify, or Vercel (all free) to get a shareable link.

## What's inside
- `index.html` — page structure
- `style.css` — all the visual design
- `script.js` — animations + the config at the top (date)
- `images/` — her photo + memory gallery photos go here
- `music/` — your song goes here as `song.mp3`

## What's new vs. your original
- Elegant serif/script typography instead of the cartoon title font, warmer rose-and-gold palette
- Ambient fairy lights + falling petals
- A brand-new "Our Memories" polaroid gallery
- A "do you have a moment?" check before the letter opens, with a soft fallback message if not
- The letter opens like an actual wax-sealed envelope, then fans out into small notes she can drag apart and read one by one, ending on a polaroid
- A floating music toggle button, since autoplay-with-sound isn't allowed by browsers
- Cake and scratch-card surprises kept, restyled to match
