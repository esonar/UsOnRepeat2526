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

  /* 03 · OUR YEAR IN NUMBERS --------------------------------- */
  numbers: {
    title: "Our year in numbers",
    countries: 3,
    countriesLabel: "Countries visited together",
    activity: "Eating",
    activityLabel: "Favorite activity",
    animalPairs: "",         // FILL IN, like 47 (hidden while empty)
    animalPairsLabel: "Times I saw two animals and said",
    animalPairsQuote: "“Look baby, it’s us”",
  },

  /* 04 · WHATSAPP ---------------------------------------------
     Totals for "baby" and "I love you" are added up for you. */
  whatsapp: {
    title: "WhatsApp was our #1 communication channel",
    footer: "21 Nov 2025 – 14 Dec 2026",

    messages: {
      intro: "You had a lot to say.",
      count: 61599,
      label: "text messages",
      detail: "across 360 days with messages",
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
    count: 16,               // CHECK: what the playlist showed on 15 Dec 2026
    line: "songs made me think of you.",
    firstLabel: "The first one",
    first:  { title: "", artist: "", added: "" },   // FILL IN, added like "2025-12-01"
    latestLabel: "The most recent one",
    latest: { title: "", artist: "", added: "" },   // FILL IN
  },

  /* 06 · THE SONGS THAT SOUND LIKE US ------------------------- */
  playlist: {
    title: "The songs that sound like us",
    line: "Every time a song made me think of you, I saved it.",
    url: "https://open.spotify.com/playlist/3FDfElAirNhDQIMVbOsJHt",
    linkLabel: "Open in Spotify",
  },

  /* 07 · ONE LAST THING ---------------------------------------
     Upload the photobook cover next to this file as cover.jpg,
     or change the name here to match your file exactly. */
  finale: {
    title: "One last thing",
    coverImage: "cover.jpg", // FILL IN by uploading the image
    prompt: "Open…",
    inside: "See you in next year’s Wrapped.",
    after: "Now open the real book.",
    replay: "Play it again",
  },
};
