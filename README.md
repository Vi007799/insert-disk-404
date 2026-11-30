# Humanity Not Found

404 Hackathon (haX.baby), world: Old Computer / Insert Disk 404.

- **Live site:** https://insert-disk-404-chi.vercel.app
- **Try a broken URL:** https://insert-disk-404-chi.vercel.app/deep/lost/page
- **Source:** https://github.com/Vi007799/insert-disk-404

## The idea
Humanity is gone. This is the last desktop computer in the world still running: a 1997 family PC on one window of sunlight. A missing page lands in its room. The machine thinks you might be the last human, and it needs your help to recover its last message.

## How to play
- Inspect the five objects in the hinted order — calendar, mug, floppy disk, keyboard, then plant — to recover the fragments of HUMANITY.DAT. Clicking an object out of order does not reveal its clue or fragment; it points you to the next required object.
- The Hint button identifies the next object in sequence. Reset starts the recovery sequence over. Finishing lights the room and restores the way back.
- Keys: Tab and Enter, arrow keys to move between objects, 1 2 3 to jump to a suggested page, H for home, B for back.

## Helping a lost visitor
The page always shows what went wrong in plain words, a Home link, a Back button, the nearest real pages ranked from the broken URL, and a search box. Languages: English, Hindi and Hinglish.

## Real HTTP 404
`src/app/not-found.tsx` is the built-in Next.js not-found page, so every unknown URL returns HTTP 404. There are no catch-all routes and no redirects. The real pages are `/`, `/about` and `/map`.

Check it:

```
curl.exe -I https://insert-disk-404-chi.vercel.app/ghost
curl.exe -I https://insert-disk-404-chi.vercel.app/a/b/c
```

The single red line in the browser console is Chrome reporting the 404 status itself.

## Works offline
`public/sw.js` is a service worker. After one online visit, the 404 page and the real pages load without a network. Online requests always go to the network, so a missing page stays a real 404.

## Run locally

```
npm install
npm run dev      # development
npm run build
npm start        # production build, needed to test offline mode
```

## Accessibility and performance
Keyboard operable, visible focus, reduced-motion support, 360px layout, silent by default with a visible Sound toggle, static pages, no external requests, system fonts only. The 404 explanation and recovery options are first in the main landmark and reading order; the interactive desk objects follow them. The visual desk layout is preserved with CSS Grid.

## Credits
Built with Next.js and React. All art is original pixel art drawn in code. No third-party fonts, images or audio files. Sounds are generated in the browser. Guestbook notes are saved only on the visitor's own device.

## AI disclosure
- Claude: design, code, UI, and brainstorming.
- ChatGPT: design brainstorming.

## Team
**Team:** AlphaCode  
**Members:** Vivek Raj and Md. Arbaj