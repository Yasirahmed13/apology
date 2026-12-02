/* ============================================================
   config.js — EVERYTHING personal lives in this one file.
   Change a value, save, refresh. No other file needs editing.

   Placeholders you can use inside any text:
     {from}      sender name          {to}        receiver name
     {nickname}  pet name             {NICKNAME}  pet name in CAPS
   ============================================================ */

const CONFIG = {
  from: "Sawaira",
  to: "my love",      // no name for the receiver: a pet name is used instead
  nickname: "love",

  // Browser tab title
  pageTitle: "For my {nickname} 💗",

  // "blush" (soft pink)  |  "picnic" (red gingham)
  // Tip: preview the other theme without editing by adding ?theme=picnic to the URL.
  theme: "blush",

  // Order of screens. Delete a line to remove a screen, or reorder them freely.
  screens: [
    "intro",
    "forgive-yes-no",
    "forgiveness-meter",
    "heart-puzzle",
    "surprise-gate",
    "you-are-my",
    "balloons",
    "note",
    "gifts",
    "little-surprises",
    "playlist",
    "certificate",
    "finale",
  ],

  /* ---------- Mascot ----------
     Leave a mood empty ("") to use the built-in kitten.
     Or point it at your own image / GIF, e.g. "assets/stickers/shy.gif". */
  stickers: {
    shy: "",
    heart: "",
    sulk: "",
    cry: "",
    cheeky: "",
    wave: "",
    flower: "",
  },

  /* ---------- Photos (Gift 1) ---------- */
  photos: {
    polaroids: [
      { src: "assets/photos/memories.jpg", caption: "memories with you" },
      { src: "assets/photos/us-in-frames.jpg", caption: "us, in frames" },
      { src: "assets/photos/favourite-day.jpg", caption: "my favourite day" },
      { src: "assets/photos/always-us.jpg", caption: "always us" },
    ],
    // Two photo-booth strips, 4 photos each
    strips: [
      [
        "assets/photos/strip-1.jpg",
        "assets/photos/strip-2.jpg",
        "assets/photos/strip-3.jpg",
        "assets/photos/strip-4.jpg",
      ],
      [
        "assets/photos/strip-5.jpg",
        "assets/photos/strip-6.jpg",
        "assets/photos/strip-7.jpg",
        "assets/photos/strip-8.jpg",
      ],
    ],
  },

  /* ---------- Little Surprises carousel ---------- */
  surprises: [
    { image: "assets/photos/surprise-flowers.jpg", caption: "flowers, because you deserve them 🌷" },
    { image: "assets/photos/surprise-coffee.jpg", caption: "one coffee date, my treat ☕" },
    { image: "assets/photos/surprise-hugs.jpg", caption: "unlimited hugs, redeem anytime 🤗" },
  ],

  /* ---------- Songs ----------
     Each song needs ONE source:
       • spotifyId: the code after "/track/" in a Spotify share link
         (plays through Spotify's embedded player: the full song if they are logged in
         to Spotify in that browser, otherwise a preview)
       • src: an mp3 you put in assets/music/, e.g. "assets/music/our-song.mp3"
       • youtubeId: the part after "v=" in a YouTube link (plays inside Gift 2 only)
     Add more songs by copying the block. */
  songs: [
    {
      title: "Janay",
      artist: "Harris Saeed",
      cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02873aad4b90f60c22484ec5a3",
      spotifyId: "",
      src: "assets/music/Harris Saeed - Janay.m4a",
      youtubeId: "",
    },
  ],

  /* ---------- Every on-screen text ---------- */
  texts: {
    common: {
      next: "Next →",
      back: "← Back",
      continue: "CONTINUE →",
      goBack: "← Go back",
      yes: "YES",
      no: "NO",
      mascotSign: "thank you",
      noSong: "No music file yet. Add one in config.js 🎵",
      spotifyWait: "Spotify is still loading. Try again in a moment 🎵",
    },

    intro: {
      label: "FOR MY {NICKNAME} ✦",
      pre: "I'm so",
      tag: "so so so",
      big: "SORRY",
      copy: "I know I upset you, and a sorry over text felt too small. So I made you this tiny website instead, to steal at least one smile from you 💗",
      button: "Come in →",
    },

    forgive: {
      question: "Will you forgive me? 🥺",
      // Shown one by one, each time NO is tapped
      noReplies: [
        "Okay... will you forgive me? 🥺",
        "Sooo... can we be good again? 👀",
        "Come on, I said I'm sorryyy 😭",
        "You know you wanna forgive me 😏",
        "Look how big YES is getting... 👀",
        "At this point, NO is barely an option 😹",
      ],
      celebrate: "I knew you'd say yes 💕",
    },

    meter: {
      title: "Forgiveness Meter",
      subtitle: "Hey {nickname}, tap the button and fill it up 🥺",
      tap: "TAP TO FORGIVE 💗",
      // The highest `from` that is ≤ the current % wins
      levels: [
        { from: 0, emoji: "😤", text: "Still angry..." },
        { from: 10, emoji: "😤", text: "Hmm... maybe a tiny bit softer" },
        { from: 40, emoji: "😶", text: "Okay, I see you trying..." },
        { from: 70, emoji: "🥺", text: "Almost there... I can feel it!" },
        { from: 100, emoji: "🥰", text: "Fully forgiven! 💗" },
      ],
    },

    puzzle: {
      title: "One heart is missing, place it 💘",
      win: "❤️ You won my heart ❤️",
    },

    gate: {
      title: "I have made something for you",
      question: "Do you wanna see it?",
      noTitle: "HOW DARE YOU!?",
      noText: "Okay okay, don't cry... let's try that again 🥺",
      tryAgain: "TRY AGAIN",
      excited: "Are you really excited?",
    },

    youAreMy: {
      title: "You Are My",
      words: [
        "peace 🕊️",
        "home 🏠",
        "my lifeline ❤️",
        "partner in crime 😜",
        "happy place 🌈",
        "favourite person ✨",
        "bestie by choice 💖",
      ],
    },

    balloons: {
      title: "Each balloon has a sorry",
      subtitle: "Pop them, one by one 🎈",
      label: "SORRY #{n} OF {total}",
      ok: "OKAY 💗",
      counter: "{n} / {total} popped",
      progress: "Forgiveness",
      done: "All {total} popped! 💖",
      messages: [
        {
          title: "I'm sorry, {to}",
          text: "I'm sorry for hurting you. You never deserved to feel that way, and I hate that I was the reason. Your smile is my favourite thing in the world, and I never want to be the one who takes it away.",
        },
        {
          title: "I'm sorry I didn't listen",
          text: "You were trying to tell me how you felt and I was too busy defending myself. I should have just listened. Your feelings always matter to me.",
        },
        {
          title: "I'm sorry for being stubborn",
          text: "I let my ego win when I should have let you win. Being right means nothing if it costs me your smile.",
        },
        {
          title: "I promise to do better",
          text: "I promise to be kinder, more patient and more understanding. You are my peace, my home and my favourite person. Please forgive me, {to}?",
          sign: "— {from} ❤️",
        },
      ],
    },

    note: {
      label: "A NOTE",
      heading: "JUST FOR YOU ✦",
      greeting: "To my {nickname},",
      letter: "I hate it when we fight, and I hate it more when it's my fault. You matter more to me than being right ever will. I'm sorry, truly. 💗",
      signature: "Yours always, {from} 💌",
      stamp: "LOVE ❤",
      // The cut-out photo peeking over the corner. Swap for your own (transparent PNG looks best).
      sticker: "assets/photos/cutout.svg",
      stickerAlt: "A little photo sticker",
    },

    gifts: {
      title: "I knew you'd say yes 💕",
      hint: "Tap a gift to open it 🎁",
      labels: ["GIFT 1", "GIFT 2", "GIFT 3"],
      memoriesTitle: "Captured memories",
      songTitle: "A song that reminds me of us",
      songIndex: 0, // which entry of `songs` plays in Gift 2 (0 = first)
      letterGreeting: "Dear Love",
      // Blank lines start a new paragraph
      letter: `I have started this letter a hundred times in my head, and every version begins the same way: I'm sorry.

I'm sorry for the words I said too fast, and for the ones I should have said and didn't. I'm sorry for the silence that came after, when all I wanted was to reach for your hand.

You are the softest part of my days. You are the first person I want to tell good news to, and the only person I want next to me when the news is bad. Somewhere between our silly jokes and our long quiet evenings, you became home to me.

I can't promise I will never mess up again. But I can promise that I will always come back, always listen, and always choose you. Every single time.

Thank you for being patient with me, {nickname}. I love you more than this little website could ever say.`,
      letterSign: "Forever yours",
    },

    surprises: {
      title: "Little Surprises",
      fromLabel: "FROM:",
      toLabel: "TO:",
      date: "DATE: Now",
      valid: "VALID FOR: Forever",
      sealed: "sealed with love, {from} 💌",
    },

    playlist: {
      title: "Songs That Feel Like Us 💗",
      playing: "♪ NOW PLAYING ♪",
      paused: "PAUSED",
    },

    certificate: {
      header: "Your Official Certificate",
      seal: "SORRY ★",
      title: "CERTIFICATE OF APOLOGY",
      presented: "this certificate is presented to",
      name: "My Love", // the big name on the certificate
      body: "This is to certify that {from} is truly, deeply and madly sorry — and that {to} is the most loving, patient and wonderful partner in the whole world.",
      thanks: "Thank you for being so wonderful.",
      save: "Save certificate",
    },

    finale: {
      label: "FOR MY LOVE ✦",
      title: "I Love You",
      sub: "MORE THAN ANYTHING",
      emoji: "💞",
      text: "If you smiled even once while going through this, it was all worth it. Now come here, I owe you a hug. 💗",
      footer: "made with 💗, hugs, and a lot of missing you",
      restart: "Start over ↺",
    },
  },
};

// Exported for the app (plain script, so the site also works when opened straight from a folder).
window.APOLOGY_CONFIG = CONFIG;
