# A Little Birthday Surprise

A romantic, three-screen birthday story built with React and Vite. All editable greetings and settings live in `src/data/birthdayContent.js`; no database or backend is needed.

## Add your photos

Put your photos in `src/assets/photos/`:

- `main-photo.jpg` for the final surprise
- `photo-01.jpg` through `photo-15.jpg` for the scrapbook

Missing photos show a placeholder, not a broken image. See `src/assets/photos/README.md` for details.

## Personalize the website

Edit `src/data/birthdayContent.js` to change the partner's name, your sign-off, PIN, relationship start date, birthday letter, flower notes, photo captions, reasons, secret message, future letter, virtual-hug messages, scratch-card messages and reveal threshold, YouTube video ID, and final-page message. Leave `relationshipStartDate` as an empty string to hide the love counter; otherwise use `YYYY-MM-DD`.

The YouTube ID is the part after `v=` in a YouTube video URL. Autoplay is attempted muted; browser autoplay restrictions may require the visitor to press **Play Our Song ❤️** to hear audio.

## Run locally

```sh
npm install
npm run dev
```

Check a production build with `npm run build`. Deploy the project to Vercel with the repository root as the project root and the default Vite build settings (`npm run build`, output folder `dist`). `vercel.json` includes a fallback rewrite for the client-side experience.
