# Osmoq

A gamified learning and quizzing platform. This repository holds the working demo, built with React and Vite: home, play, Olympiads, how it works, for teachers and about pages, join codes, quiz designer, and teacher and organisation panels. Demo data is saved only in the browser. The Express and MongoDB backend and real accounts are not built yet.

## Phases

The site currently shows Phase 1: one page with the banner, About, How it works and contact details. The quizzes, Olympiads, logins and panels are kept for Phase 2. To show them, set `PHASE` to 2 in `client/src/config.js`. Contact details, social links and languages are in the same file.

## Run it

```bash
cd client
npm install
npm run dev
```

Then open http://localhost:5173.

## Credits

- 3D art: [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji), MIT licence. Keep `client/public/art/LICENSE.txt` with the images.
- Fonts: Bubblegum Sans, Poppins, Patrick Hand and Pacifico, SIL Open Font License; Luckiest Guy, Apache License 2.0.
