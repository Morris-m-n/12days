/* =====================================================================
   THE 12 DAYS OF US — ALL EDITABLE CONTENT LIVES IN THIS FILE
   ---------------------------------------------------------------------
   • Change any text between the quotes. Keep the quotes and commas.
   • Photos: put your images in  assets/photos/  and use the file names
     below (or change the names here). JPG or WebP, about 1200px wide.
     A photo that is missing shows a soft placeholder, never a broken icon.
   • Dates are "YYYY-MM-DD" and use her phone's local date.
   • To test any day before it arrives, open the site with
       ?preview=2026-12-25   (on your own hosting)  or  #preview-25
     and turn preview off again with  #preview-off
   ===================================================================== */

window.CONTENT = {
  herName: "my love",          // shown as "For my love" on the welcome screen
  signature: "Me",             // your name, used to sign the letters
  year: 2026,

  // The little music button docked in the corner
  music: {
    label: "The 12 Days of Christmas",
    url: "https://open.spotify.com/track/4qIYGQSqWhdOqotrTJ4fcr?si=5238ffe6cc7f45dd"
  },

  intro: {
    title: "The 12 Days of Us",
    sub: "A little something, made by hand",
    hint: "Press and hold the seal",
    nudges: ["A little longer…", "Hold it like you mean it.", "Almost. Don't let go."]
  },

  // Shown when she taps a gift that isn't ready yet. {date} and {n} are filled in.
  lockedLines: [
    "Nice try. This one opens on {date}.",
    "Patience, my love. {n} more sleeps.",
    "Locked tighter than my snack drawer. Come back {date}.",
    "No peeking. I said I would know, and I know.",
    "Bribes accepted, but only in kisses. Still opens {date}."
  ],

  /* -------------------------------------------------------------------
     PART A — ANNIVERSARY (13 December)
     ------------------------------------------------------------------- */
  anniversary: {
    date: "2026-12-13",
    heading: "Ten months of us. A thousand reasons to celebrate you.",
    text: "Today is about celebrating us, the memories we've made, the moments we've shared and the beautiful person who makes this journey worthwhile. I wanted to do something a little different this year, something that reminds you just how special you are to me. So, before Christmas begins, there's one little surprise waiting just for you.",
    button: "Open your anniversary gift",

    revealTitle: "Happy ten months",
    revealIntro: "Every story has a first page. This one is ours, and it's my favourite one yet.",

    letter: {
      dateLine: "13 December 2026",
      greeting: "My love,",
      paragraphs: [
        "Happy ten-month anniversary. Ten whole months of you stealing the blanket, laughing at my jokes (most of them) and making ordinary days feel like something worth writing down.",
        "I kept trying to work out how to say thank you for these ten months, and I kept landing on the same thing: you make everything lighter. Even the hard weeks felt manageable, because at the end of them there was you.",
        "So I built you a little world. It's a bit silly and a bit sentimental, which, honestly, is also a fair description of us.",
        "Today is chapter one. Starting tomorrow, there's something new waiting for you every day until Christmas. No skipping ahead. I will know."
      ],
      signoff: "All my love, always,"
    },

    photo: {
      src: "assets/photos/anniversary.jpg",
      caption: "My favourite photo of us. Don't argue, you look perfect."
    },

    messageTitle: "A little note",
    message: "Ten months down, forever to go. Thank you for choosing me every single day, even the days I eat the last of the snacks.",

    gift: {
      title: "A night out, just the two of us",
      description: "Dress up, because I'm taking you to dinner. The table is booked, the evening is planned, and the only thing you need to bring is that smile.",
      hint: "Details: Saturday at 7:30 pm. I'll pick you up."
    }
  },

  /* -------------------------------------------------------------------
     PART B — THE CHRISTMAS COUNTDOWN
     ------------------------------------------------------------------- */
  christmas: {
    heading: "Twelve days. Twelve surprises. All for you.",
    text: "Christmas is a season of giving, and this year I've decided to make the countdown a little more magical. Every day, a new little surprise awaits you. Some will make you smile, some will make you laugh, and hopefully, a few will remind you just how much you mean to me.",
    calendarHeading: "Your little Christmas countdown",
    christmasDay: "2026-12-25"
  },

  days: [
    /* ---------- DAY 1 ---------- */
    {
      date: "2026-12-14", type: "letter", icon: "mail",
      title: "A Letter for You",
      intro: "Let's start with the thing I'm best at: overthinking how much I appreciate you. I wrote it down so you can keep it.",
      letter: {
        greeting: "My love,",
        opening: "I sat down to write you one thing I appreciate about you, and it got out of hand. So here are twelve, one for every day of this little countdown.",
        items: [
          "The way you laugh at my jokes, even the ones that don't deserve it.",
          "How you remember the tiny details everyone else forgets.",
          "That you make every room warmer just by walking into it.",
          "Your patience with me, especially before I've had breakfast.",
          "How kind you are to everyone, even when nobody is watching.",
          "The way you get excited about little things.",
          "That you're the first person I want to tell everything to.",
          "How you believe in me, sometimes more than I do.",
          "Your terrible, wonderful sense of humour.",
          "The way you make home feel like home.",
          "How you never let me win an argument I'm wrong about. Which is most of them.",
          "Simply that you're you, and that you chose me."
        ],
        closing: "Eleven more surprises to go. Pace yourself.",
        signoff: "Yours,"
      }
    },

    /* ---------- DAY 2 ---------- */
    {
      date: "2026-12-15", type: "gallery", icon: "camera",
      title: "Our Memories",
      intro: "A little scrapbook of my favourite moments with you. Tap a photo to turn it over.",
      photos: [
        { src: "assets/photos/memory-1.jpg", caption: "Where it all started", note: "I had no idea how much I'd love this face." },
        { src: "assets/photos/memory-2.jpg", caption: "Our first trip", note: "Still the best wrong turn we ever took." },
        { src: "assets/photos/memory-3.jpg", caption: "You, mid-laugh", note: "My favourite view, every time." },
        { src: "assets/photos/memory-4.jpg", caption: "Proof we're cute", note: "Exhibit A. I rest my case." },
        { src: "assets/photos/memory-5.jpg", caption: "That one evening", note: "I think about this night more than you know." },
        { src: "assets/photos/memory-6.jpg", caption: "An ordinary day", note: "Ordinary with you is my favourite kind." }
      ]
    },

    /* ---------- DAY 3 ---------- */
    {
      date: "2026-12-16", type: "jewellery", icon: "gem",
      title: "Something to Wear",
      intro: "Something small and sparkly, so you can carry a little bit of this Christmas around with you.",
      gift: {
        name: "A little something that sparkles",
        description: "I picked it because it reminded me of you: delicate, a bit dazzling, and impossible to stop looking at.",
        hint: "The real one is waiting for you. Ask me where.",
        photo: ""   // optional, e.g. "assets/photos/necklace.jpg"
      }
    },

    /* ---------- DAY 4 ---------- */
    {
      date: "2026-12-17", type: "playlist", icon: "disc",
      title: "Our Soundtrack",
      intro: "Every song on here has a reason. Press play, then open it in Spotify and listen properly.",
      playlistUrl: "",   // paste your Spotify playlist link here to show a 'Play the whole thing' button
      tracks: [
        { title: "Lover", artist: "Taylor Swift", note: "Because this is just us." },
        { title: "Adore You", artist: "Harry Styles", note: "Self-explanatory." },
        { title: "Until I Found You", artist: "Stephen Sanchez", note: "Accurate. Very accurate." },
        { title: "Best Part", artist: "Daniel Caesar, H.E.R.", note: "You are, in fact, the best part." },
        { title: "Golden Hour", artist: "JVKE", note: "This one sounds like the way you look in the evening light." },
        { title: "Perfect", artist: "Ed Sheeran", note: "Yes, it's cheesy. So am I." },
        { title: "Die With A Smile", artist: "Lady Gaga, Bruno Mars", note: "For the car rides." },
        { title: "Can't Help Falling in Love", artist: "Elvis Presley", note: "I really couldn't." }
      ]
    },

    /* ---------- DAY 5 ---------- */
    {
      date: "2026-12-18", type: "movie", icon: "film",
      title: "A Movie Date with Me",
      intro: "You are cordially invited to the most exclusive screening in town. Capacity: two.",
      ticket: {
        number: "No. 1218",
        details: [
          ["Date", "Friday 18 December"],
          ["Doors", "8:00 pm"],
          ["Venue", "Our sofa, premium seating"],
          ["Seat", "Next to me. Non-negotiable."],
          ["Dress code", "Pyjamas and fluffy socks"]
        ],
        fine: "Non-refundable. Non-transferable. Cuddles included."
      },
      movies: [
        { title: "The Holiday", year: "2006", line: "Two cottages, one swap, a lot of feelings." },
        { title: "Love Actually", year: "2003", line: "The one we argue about every year." },
        { title: "Elf", year: "2003", line: "For when you want to laugh until you snort." }
      ],
      snacks: ["Popcorn", "Hot chocolate", "Something sweet", "Pizza", "Unlimited cuddles"]
    },

    /* ---------- DAY 6 ---------- */
    {
      date: "2026-12-19", type: "reasons", icon: "notes",
      title: "A Hundred Little Reasons",
      intro: "I filled a jar with a hundred reasons I love you. Tap it to pull one out. Try to find them all.",
      reasons: [
        "Your laugh. The real one, not the polite one.",
        "The way you say my name when you're happy to see me.",
        "You make boring errands fun.",
        "You're the kindest person I know.",
        "You always know when something's wrong, even when I say it's fine.",
        "Your hugs fix things words can't.",
        "You're ridiculously beautiful and you don't even try.",
        "The face you make when food is really good.",
        "You never make me feel silly for being silly.",
        "You listen properly, with your whole face.",
        "You make me want to be better.",
        "Your terrible jokes. Okay, some of them are good.",
        "You make Sunday mornings my favourite part of the week.",
        "The way you hold my hand without thinking about it.",
        "You're braver than you think you are.",
        "You remember things I mentioned once, months ago.",
        "You get genuinely excited about little things.",
        "You put up with my singing.",
        "Your taste in music. Mostly.",
        "You look after the people you love so fiercely.",
        "You make me laugh until I can't breathe.",
        "You're the best person to do absolutely nothing with.",
        "You're honest with me, even when it's hard.",
        "The way your eyes go soft when you're sleepy.",
        "You steal the blanket, but you're warm, so it evens out.",
        "You make every plan better.",
        "You believe in me on the days I don't.",
        "You know my order without asking.",
        "You're always on my side.",
        "You make home feel like home.",
        "Your patience, especially with me.",
        "Your stubbornness, which is somehow also cute.",
        "You're the first person I want to tell good news to.",
        "You're also the first person I want to tell bad news to.",
        "You dance in the kitchen.",
        "You make hard days lighter.",
        "You're so, so clever.",
        "You notice beautiful things everyone else walks past.",
        "You forgive easily and love loudly.",
        "Your sleepy voice.",
        "You always smell amazing. How?",
        "You make me laugh at things I didn't know were funny.",
        "You're my favourite notification.",
        "You make me feel safe.",
        "You challenge me, in the best way.",
        "You're generous with your time and your heart.",
        "You make even a queue fun.",
        "You look good in everything. Including my hoodies.",
        "You're curious about everything.",
        "You still give me butterflies.",
        "You make my friends feel welcome.",
        "You turn ordinary days into memories.",
        "You're never too proud to say sorry.",
        "You let me be completely myself.",
        "You make me feel like the luckiest person in every room.",
        "Your face when you're concentrating.",
        "You always share your food. Eventually.",
        "You're strong in ways most people never see.",
        "You make the best plans and the best spontaneous decisions.",
        "You check that I got home safe.",
        "You can turn my bad mood around in minutes.",
        "You're excellent company on long drives.",
        "You're the reason I smile at my phone like an idiot.",
        "You care deeply about doing the right thing.",
        "You make me try new things.",
        "Your goodnight texts.",
        "Your good morning texts.",
        "You understand me without me having to explain.",
        "You're cute when you're annoyed. Still, please don't be annoyed.",
        "You're a wonderful listener and an even better talker.",
        "You make Christmas feel more like Christmas.",
        "You're my favourite person to be lazy with.",
        "You never give up on the people you love.",
        "You laugh with your whole body.",
        "You make me feel at peace.",
        "You always know the right thing to say. Or the right silence.",
        "You're thoughtful in a hundred tiny ways.",
        "You make the future feel exciting.",
        "You're gentle with my heart.",
        "You're my best friend.",
        "You make me proud every single day.",
        "You're the plot twist I never saw coming.",
        "You make me braver.",
        "Your hand fits perfectly in mine.",
        "You make my world softer.",
        "You never stop surprising me.",
        "You make little things feel big.",
        "You're worth every second.",
        "You're my calm in the chaos.",
        "You love with your whole chest.",
        "You're always worth the wait. Even when you're running late.",
        "You make anywhere feel like home.",
        "You make me excited to grow old.",
        "You chose me, and you keep choosing me.",
        "You turned 'me' into 'us'.",
        "You make every year better than the last.",
        "You're the best thing that ever happened to me.",
        "Every day with you is a gift. Yes, that pun was intentional.",
        "I could keep going forever.",
        "Because you're you. That's the whole reason, really."
      ]
    },

    /* ---------- DAY 7 ---------- */
    {
      date: "2026-12-20", type: "flowers", icon: "flower",
      title: "Flowers for My Favourite Person",
      intro: "These ones need a little help. Give them some water and see what happens.",
      tag: {
        to: "For my favourite person",
        message: "Purple, obviously. I'd give you a whole garden if I could fit it through the door.",
        note: "The real bouquet is on its way to you today."
      }
    },

    /* ---------- DAY 8 ---------- */
    {
      date: "2026-12-21", type: "quiz", icon: "quiz",
      title: "The Us Quiz",
      intro: "How well do you know us? There are prizes. The prize is me. You were getting that anyway.",
      // answer = position of the correct option, counting from 0
      // EDIT the memory questions (marked ✎) so the answers match your story
      questions: [
        { q: "Where did we go on our first date?", options: ["A café", "The cinema", "Dinner", "A long walk"], answer: 3,
          right: "Look at you, remembering everything.", wrong: "Hmm. I'm going to pretend I didn't see that." }, // ✎
        { q: "Who said 'I love you' first?", options: ["You did", "I did", "We both said it"], answer: 2,
          right: "Correct. Neither of us could wait.", wrong: "Bold claim. The jury disagrees." }, // ✎
        { q: "Who takes longer to get ready?", options: ["You", "Me", "It depends who's asking"], answer: 2,
          right: "Diplomatic. I like it.", wrong: "I'm not saying anything. I like being alive." },
        { q: "Who is the better cook?", options: ["You", "Me", "Whoever is ordering takeaway"], answer: 2,
          right: "Correct. The delivery app thanks you for your loyalty.", wrong: "Interesting. Let's settle this in a cook-off." },
        { q: "Who falls asleep first during a movie?", options: ["You, every time", "Me, every time", "The movie, honestly"], answer: 1,
          right: "Guilty. Fifteen minutes in, every single time.", wrong: "Nice try, but we both know it's me." }, // ✎
        { q: "What's my favourite thing about you?", options: ["Your smile", "Your laugh", "Your heart", "Trick question, it's all of it"], answer: 3,
          right: "Exactly. You're unfair like that.", wrong: "Close, but you're underselling yourself." },
        { q: "What month did we first meet?", options: ["January", "April", "June", "November"], answer: 2,
          right: "You remembered. My heart.", wrong: "Wow. Wow. (I'm kidding. Mostly.)" }, // ✎
        { q: "How much do I love you?", options: ["A lot", "Loads", "More than yesterday, less than tomorrow"], answer: 2,
          right: "Correct, and it's not even close.", wrong: "Way more than that. Try again." }
      ],
      verdicts: [
        "Are you sure you're my girlfriend? (Kidding. Rematch.)",
        "Not bad. We'll call it charming.",
        "Pretty impressive. You clearly pay attention.",
        "Perfect score. Marry me. Wait, not like this."
      ]
    },

    /* ---------- DAY 9 ---------- */
    {
      date: "2026-12-22", type: "selfcare", icon: "droplet",
      title: "A Little Self-Care",
      intro: "You look after everyone. Today it's your turn. Scratch gently, like you deserve.",
      prize: {
        title: "A full pamper day",
        description: "Massage, facial, the works. Booked, paid for, and yours whenever you want it."
      },
      coupons: [
        "One foot rub, no questions asked",
        "Breakfast in bed, your choice",
        "A whole evening of you picking the TV",
        "One bubble bath, candles included"
      ]
    },

    /* ---------- DAY 10 ---------- */
    {
      date: "2026-12-23", type: "bucket", icon: "compass",
      title: "Our Future Adventures",
      intro: "Things I want to do with you. Tick them off together, and add your own.",
      items: [
        "Watch a sunrise from somewhere high",
        "Take a cooking class together",
        "A weekend somewhere we've never been",
        "Swim somewhere with impossibly blue water",
        "Learn to dance properly",
        "A road trip with no plan at all",
        "A picnic under the stars",
        "See our favourite artist live",
        "Build a blanket fort and refuse to leave it",
        "Write each other letters for a whole month"
      ]
    },

    /* ---------- DAY 11 ---------- */
    {
      date: "2026-12-24", type: "eve", icon: "candy",
      title: "A Sweet Little Surprise",
      intro: "It's Christmas Eve. One more sleep. But first, this one has your name on it.",
      gift: {
        name: "Your Christmas Eve box",
        description: "Cosy pyjamas, your favourite sweets and a hot chocolate kit for tonight."
      },
      message: [
        "Christmas Eve has always felt like the best part to me. Everything is still ahead of you, the lights are on, and the whole world feels a bit softer.",
        "That's what being with you feels like, every day. Thank you for being my favourite part of every season."
      ]
    },

    /* ---------- DAY 12 — THE FINALE ---------- */
    {
      date: "2026-12-25", type: "finale", icon: "star",
      title: "Forever Wouldn't Be Long Enough",
      heading: "And just like that, our little Christmas story comes to an end.",
      text: "Twelve days, twelve surprises, and countless reasons to be grateful for you. I hope every little gift reminded you that you are loved, appreciated and cherished. If there's one thing I wish for this Christmas, it's that we continue creating beautiful memories together.",
      letter: {
        greeting: "Merry Christmas, my love,",
        paragraphs: [
          "If you're reading this, you made it through all twelve days without peeking. Probably. I'm choosing to believe you.",
          "I wanted this Christmas to feel different. Not because of the gifts, but because I wanted you to wake up every morning knowing, without any doubt, how loved you are.",
          "You make my life brighter in ways I'm still figuring out how to say out loud. You're my best friend, my favourite person and the best decision I never had to think twice about.",
          "Here's to every Christmas after this one. I can't wait to spend them all with you."
        ],
        signoff: "Forever yours,"
      },
      gift: {
        name: "Your Christmas gift",
        description: "The last one, and my favourite. Come find me. I'm the one grinning.",
        closing: "Merry Christmas, my love. Forever wouldn't be long enough."
      }
    }
  ],

  footer: "Made by hand, one snowflake at a time, for you."
};
