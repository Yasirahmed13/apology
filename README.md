# A tiny apology website 💗

A small, mobile-first, multi-screen "I'm sorry" you can send instead of a plain text. Thirteen playful screens (a forgiveness meter, balloons to pop, gifts to open, a playlist, a printable certificate…) with an original kitten mascot.

Plain HTML + CSS + JavaScript. No framework, no build step, no accounts. The only things loaded from the internet are Google Fonts and, if you use a Spotify song, Spotify's player.

```
index.html     the page shell (you never need to touch it)
styles.css     both themes
app.js         all the screens and animations
config.js      ← everything personal lives here
assets/
  photos/      your pictures (pastel placeholders are included)
  stickers/    optional images/GIFs that replace the kitten
  music/       your mp3 files
```

## Try it

Double-click `index.html`, or for the most realistic preview serve the folder:

```
npx serve .
```

Then open the address it prints on your phone, or in a desktop browser narrowed to about 390 px.

## Make it yours: edit `config.js`

Open `config.js` in any text editor, change the values, save and refresh. Nothing else needs editing.

### Names

```js
from: "Sawaira",    // you
to: "my love",      // them (a name or a pet name)
nickname: "love",   // what you call them
```

Inside any text you can write `{from}`, `{to}`, `{nickname}` or `{NICKNAME}` (capitals) and the name is filled in.

### Theme

```js
theme: "blush",   // soft pink   — or —   "picnic" (red gingham)
```

To peek at the other theme without editing, add `?theme=picnic` (or `?theme=blush`) to the address.

### Screens

`screens` is the running order. Delete a line to remove that screen, or move lines to reorder them. Back/Next buttons follow the new order automatically.

### Texts

Every sentence on the site is under `texts`, grouped by screen: the intro copy, the six "NO" replies, the meter statuses, the "You are my" words, the balloon messages, the note, the long love letter (Gift 3, blank lines start a new paragraph), the certificate and the finale. You can add or remove balloons and "You are my" words; the counters adapt.

### Photos

1. Copy your pictures into `assets/photos/` (square-ish JPG or PNG, about 800 px wide is plenty).
2. Point `config.js` at them:

```js
photos: {
  polaroids: [
    { src: "assets/photos/beach.jpg", caption: "memories with you" },
    ...
  ],
  strips: [ [4 photo paths], [4 photo paths] ],   // the two photo-booth strips
},
surprises: [
  { image: "assets/photos/flowers.jpg", caption: "flowers, because you deserve them 🌷" },
],
```

The cut-out photo peeking over the note is `texts.note.sticker` (a PNG with a transparent background looks best).

### Songs

Each entry in `songs` needs one source:

```js
{ title: "Janay", artist: "Harris Saeed", cover: "https://… or assets/photos/cover.jpg",
  spotifyId: "012VlQJvQqyo9DoYiNfJoE",  // the code after /track/ in a Spotify share link
  src: "",                              // or an mp3: "assets/music/our-song.mp3"
  youtubeId: "" }                       // or a YouTube id
```

- With `spotifyId`, the song plays through Spotify's embedded player (the card shown in Gift 2). The site's own play buttons, the playlist screen and the top-right pill control it. Spotify plays the full song for people logged in to Spotify in that browser and a short preview for everyone else. On some phones the first play has to be a tap on the Spotify card itself. "Start over" stops it.

- With `src`, the song plays in the playlist screen, in Gift 2, and keeps playing in the little pill at the top right while they move between screens.
- With only `youtubeId` (the part after `v=` in a YouTube link), the video is embedded in Gift 2. YouTube songs can't play in the playlist screen.
- `texts.gifts.songIndex` chooses which song Gift 2 uses (0 is the first).
- Browsers only allow sound after a tap, so music never starts by itself.

Only use music you have the right to share.

### Stickers (replace the kitten)

The built-in kitten has seven moods: `shy`, `heart`, `sulk`, `cry`, `cheeky`, `wave`, `flower`. To swap any of them for your own image or GIF, put the file in `assets/stickers/` and set its path:

```js
stickers: { shy: "assets/stickers/shy.gif", heart: "", ... }
```

Moods left as `""` keep the kitten. Use only artwork you made or are allowed to use.

## Put it online (free)

It is a folder of static files, so any static host works. Upload the whole folder with `index.html` at the top level.

### Netlify (drag and drop, about a minute)

1. Go to <https://app.netlify.com/drop>.
2. Drag this folder onto the page.
3. Copy the link it gives you and send it. You can rename the site under *Site configuration*.

### Cloudflare Pages

1. In the Cloudflare dashboard open **Workers & Pages → Create → Pages → Upload assets**.
2. Name the project, drag this folder in, press **Deploy**.
3. Your link is `https://<project>.pages.dev`.

If you connect a Git repository instead: framework preset **None**, build command empty, output directory `/`.

### GitHub Pages

1. Create a repository and upload all the files (keep `index.html` in the root).
2. **Settings → Pages → Build and deployment**: Source **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
3. After a minute the site is at `https://<username>.github.io/<repository>/`.

Note that a public repository shows your photos and letter to anyone who finds it.

## Good to know

- Links work per screen (for example `…/#/balloons`) and the browser's back button works.
- "Save certificate" opens the print dialog with only the certificate on the page; choose *Save as PDF*.
- People who have "reduce motion" turned on get the same site without the floating and falling animations.
- Works in current Chrome, Safari, Firefox and Edge.
