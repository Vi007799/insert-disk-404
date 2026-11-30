# Humanity Not Found

404 Hackathon (haX.baby), world: Old Computer / Insert Disk 404.

- **Live site:** https://insert-disk-404-chi.vercel.app
- **Try a broken URL:** https://insert-disk-404-chi.vercel.app/deep/lost/page
- **Source:** https://github.com/Vi007799/insert-disk-404

## The idea

Humanity is gone. This is the last desktop computer in the world still running: a 1997 family PC on one window of sunlight. A missing page lands in its room. The machine thinks you might be the last human, and it needs your help to recover its last message.

## How to play

- Inspect the five objects in order: calendar, mug, floppy disk, keyboard, then plant.
- Each correct object reveals a fragment of `LAST_MESSAGE.DAT`. Selecting an object out of order displays a wrong-clue message without revealing its fragment.
- Use **Hint** to read a clue for the next object. **Reset** restarts the recovery sequence.
- After all five fragments are recovered, open `LAST_MESSAGE.DAT` to read the message, then return to the root directory.
- Use Tab and Enter to operate controls, and the arrow keys to move between the five objects. **H** goes home and **B** goes back.

## Helping a lost visitor

The recovery screen explains the missing file, offers a way to inspect the surviving objects, and provides Home and Back navigation. The site also includes an About page and a site map. The interface supports English, Hindi and Hinglish.

## Real HTTP 404

`src/app/not-found.tsx` renders the recovery screen through Next.js's not-found page. Unknown URLs return HTTP 404. There are no catch-all routes or redirects. The real pages are `/`, `/about` and `/map`.

Check it:

```
curl.exe -I https://insert-disk-404-chi.vercel.app/ghost
curl.exe -I https://insert-disk-404-chi.vercel.app/a/b/c
```

## Works offline

`public/sw.js` provides offline support. After an online visit, the recovery page and real pages can load without a network. Online navigation always goes to the network, so a missing page remains a real HTTP 404.

## Run locally

```
npm install
npm run dev      # development
npm run build
npm start        # production build, needed to test offline mode
```

## Accessibility and performance

The interface supports keyboard operation, visible focus, reduced motion, and narrow screens. Sound is off by default and has a visible toggle. The recovery instructions and status are presented before the interactive desk objects in the reading order. The visual desk layout uses CSS Grid.

## Credits

Built with Next.js and React. All artwork is original pixel art drawn in code. Sounds are generated in the browser. The interface uses system monospace fonts.

## AI disclosure

- Claude: design, code, UI, and brainstorming.
- ChatGPT: design brainstorming and modifications.

## Team

**Team:** AlphaCode  
**Members:** Vivek Raj and Md. Arbaj
