/* ============================================================
   US, ON REPEAT: ALL THE EDITABLE CONTENT LIVES IN THIS FILE

   How to edit:
   - Change only what is between the "quotes", or the plain numbers.
   - Dates are always "YYYY-MM-DD", for example "2025-11-21".
   - Leave something as "" and the site hides it.
   - Keep the commas at the ends of the lines.

   Still to fill in: search this file for  FILL IN
   ============================================================ */

window.CONTENT = {

  /* 01 · THE COVER ------------------------------------------- */
  cover: {
    title: "Us, on Repeat",
    subtitle: "The Relationship Wrapped ’25–’26",
    button: "Play our year",
  },

  /* BACKGROUND MUSIC ------------------------------------------
     Plays from "Play our year" until "You were on my mind".
     If you own an audio file you may use, upload it here and put its
     name in audioFile, like "song.mp3". Otherwise Spotify plays it. */
  music: {
    title: "My Moon My Man",
    artist: "FINNEAS",
    audioFile: "",
    spotifyUrl: "https://open.spotify.com/track/3VYSKGBdjbGC4owpHULCPe",
    prompt: "Press play for the soundtrack",
    skip: "Start without music",
  },

  /* 02 · IT STARTED HERE --------------------------------------
     The number of days is worked out from these two dates.
     If either one is empty, only the title shows. */
  started: {
    title: "It started here",
    firstMet: "",            // FILL IN, like "2025-01-31"
    anniversary: "",         // FILL IN, like "2026-01-31"
    daysLabel: "days",
    firstMetLabel: "First met",
    anniversaryLabel: "Anniversary",

    // The bar. Upload the photo next to this file as marea.jpg.
    place: {
      name: "Marea",
      address: "Limmatquai 98, 8001 Zürich",
      photo: "marea.jpg",
    },
    // The confession, then the logo. Upload the logo as hinge.png.
    twistStart: "Mmmm",
    twist: "actually, this might be a more honest statement about where it all started:",
    app: {
      name: "Hinge",
      logo: "hinge.png",
    },
  },

  /* THE OPENING TRACK (right after Hinge) ---------------------- */
  opening: {
    label: "THE OPENING TRACK",
    question: "Wanna take a guess?",
    button: "See his guess",
    guess: "Swahili?",
    punchline: "Somehow, this worked.",
  },

  /* 03 · OUR YEAR IN NUMBERS --------------------------------- */
  numbers: {
    title: "Our year in numbers",
    line: "Since this is our relationship wrapped, and I deal with numbers daily, here are some numbers about us.",
    countries: 3,
    countriesLabel: "Countries visited together",
    animalPairs: "",         // FILL IN, like 47 (hidden while empty)
    animalPairsLabel: "Times I saw two animals and said",
    animalPairsQuote: "“Look baby, it’s us”",
    dinner: {
      intro: "Our top genre was…",
      word: "Dinner.",
      receiptTitle: "TABLE FOR TWO",
      receiptLabel: "Days we talked about food or eating",
      receiptAbout: "About",
      receiptCount: 242,
      receiptNote: "And it started with zucchini pasta.",
    },
  },

  /* 04 · WHATSAPP ---------------------------------------------
     Totals for "baby" and "I love you" are added up for you. */
  whatsapp: {
    title: "WhatsApp was our #1 communication channel",
    footer: "21 Nov 2025 – 14 Dec 2026",

    messages: {
      intro: "We had a lot to say.",
      count: 61599,
      label: "text messages",
      detail: "across 389 days.",
      countSeconds: 4.5,     // how long the number takes to count up
    },
    baby: {
      question: "Who said “baby” more?",
      ece: 2280,
      gianin: 4208,
      punchline: "Gianin was responsible for 65% of all baby activity.",
    },
    love: {
      question: "Okay, but who said “I love you” more?",
      ece: 482,
      gianin: 112,
      punchline: "",
    },
    languages: {
      intro: "A little multilingual.",
      first:  { word: "my love", count: 135 },
      second: { word: "aşkım",   count: 71 },
    },
    emoji: {
      intro: "The emoji encore.",
      list: [
        { emoji: "❤️", name: "red heart",     count: 2722 },
        { emoji: "😭", name: "sobbing face",  count: 1822 },
        { emoji: "🥺", name: "pleading face", count: 1530 },
      ],
      punchline: "So basically, we had feelings.",
    },
  },

  /* 05 · YOU WERE ON MY MIND ---------------------------------- */
  songs: {
    title: "You were on my mind",
    count: 17,
    line: "songs made me think of you.",
    firstLabel: "The first one",
    first:  { title: "", artist: "", added: "" },   // FILL IN, added like "2025-12-01"
    latestLabel: "The most recent one",
    latest: { title: "", artist: "", added: "" },   // FILL IN
  },

  /* GUESS WHEN I ADDED IT --------------------------------------
     "correct" must match one of the options exactly.
     Leave a trackUrl as "" to play that round without a player. */
  quiz: {
    intro: "Before getting to see the full playlist, do you know when I added the songs specifically?",
    rounds: [
      {
        title: "Bi kere öpse bükülür uzay",
        translation: "One kiss from you and space would bend.",
        artist: "TUANA",
        options: ["2025-12-28", "2026-01-07", "2026-01-13", "2026-01-24"],
        correct: "2026-01-13",
        trackUrl: "https://open.spotify.com/track/3a61r0HCZxxiKW86NwORDb",
      },
      {
        title: "Küt küt",
        translation: "",
        artist: "aisu",
        options: ["2026-06-12", "2026-06-24", "2026-07-01", "2026-07-18"],
        correct: "2026-07-01",
        trackUrl: "https://open.spotify.com/track/2vHlTSwuCZ34KXnvwJu167",
      },
      {
        title: "Fantasy",
        translation: "",
        artist: "Kali Uchis ft. Don Toliver",
        options: ["2026-02-20", "2026-03-12", "2026-04-05", "2026-04-08"],
        correct: "2026-03-12",
        trackUrl: "https://open.spotify.com/track/1dvqHhLNccePPBHq11TW7v",
      },
    ],
    right: "You got it.",
    wrong: "Here’s when it made the playlist.",
    added: "I added it on [date].",
    next: "Next song",
    last: "See your score",
    scoreLine: "out of",
    playAll: "Play the whole thing",
    linkLabel: "Open in Spotify",
  },

  /* 06 · THE SONGS THAT SOUND LIKE US ------------------------- */
  playlist: {
    title: "The songs that sound like us",
    line: "Every time a song made me think of you, I saved it.",
    url: "https://open.spotify.com/playlist/3FDfElAirNhDQIMVbOsJHt",
    linkLabel: "Open in Spotify",
  },

  /* 07 · ONE LAST THING ---------------------------------------
     The whole cover image is fitted onto the book, whatever its shape. */
  finale: {
    title: "One last thing",
    coverImage: "cover.jpg",
    prompt: "Open…",
    inside: "See you in next year’s Wrapped.",
    after: "Now open the 4th envelope.",
    replay: "Play it again",
  },
};
