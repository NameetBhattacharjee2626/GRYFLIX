/**
 * ============================================================================
 *  GRYFFLIX — EASY CUSTOMIZATION FILE
 * ============================================================================
 *  Edit this single file to personalize every detail for her:
 *  - Sealed letter opening (her name, envelope message)
 *  - Profile screen ("Who dares to enter?")
 *  - Hero banner (your best video together + gold title)
 *  - The 3 custom rows:
 *      • First Spells (early days)
 *      • Memories Under Enchantment (photos)
 *      • Mischief Managed by Us (your inside jokes)
 *  - Locked "Restricted Section" finale (secret date + personal video message)
 *
 *  HOW TO ADD YOUR OWN PHOTOS & VIDEOS:
 *  1. Drop files (.jpg, .png, .webp, .mp4, .webm, .mov) into the `media/` folder.
 *  2. Update the `src`, `poster`, `backdrop`, and `video` paths below.
 *  3. Save this file and refresh `index.html`!
 * ============================================================================
 */

window.GRYFFLIX_DATA = {
  // ── Global Brand & Personalization ────────────────────────────────────────
  site: {
    brandName: "GRYFFLIX",
    brandTagline: "Gryffindor Edition",
    recipientName: "My Love",          // ★ Change to her name (e.g., "Ananya", "Sarah")
    recipientInitial: "H",             // ★ Letter shown on wax seal & avatar fallback
    senderName: "Yours Always",
    house: "Gryffindor",
    sinceYear: "2025",
    footerQuote: "I solemnly swear that this page was made with all my heart."
  },

  // ── 1. Opening: Sealed Letter ─────────────────────────────────────────────
  openingLetter: {
    enabled: true,
    eyebrow: "PRIVATE OWL POST · HOGWARTS EXPRESS",
    addressedToLabel: "To",
    recipientLine: "My Favorite Witch", // ★ Change to her full name or nickname
    tapPrompt: "Tap the seal to open",
    stampLetter: "G",
    letterHeading: "You've got a spellbinding delivery.",
    letterSubtext: "A collection of us, saved in crimson and gold."
  },

  // ── 2. Profile Screen: "Who dares to enter?" ──────────────────────────────
  profileScreen: {
    enabled: true,
    title: "Who dares to enter?",
    subtitle: "Only one wizard has clearance tonight.",
    profile: {
      name: "My Love",                  // ★ Change to her name
      tag: "Riya Singh Bhattacharjee",
      avatarImage: "media/Riya/IMG20261218144011.jpg" // ★ Replace with her favorite portrait!
    }
  },

  // ── 3. Hero Banner (Best Video Together, Candlelit Gold Text) ─────────────
  hero: {
    itemId: "our-story",
    eyebrow: "GRYFFINDOR ORIGINAL",
    title: "The Girl Who Stole My Heart",
    match: "100% Match",
    year: "2025 – Forever",
    badge: "4K",
    seasonsLabel: "Our Story",
    synopsis:
      "Every laugh, every late-night adventure, and every quiet moment that felt like pure magic—captured here in one place made just for you.",
    backdrop: "media/Riya/IMG20261224140836.jpg",
    // ★ Drop your best video together in media/ and set the filename here:
    //   Example: video: "media/our-best-video.mp4"
    video: "media/Riya/lv_0_20261113222058.mp4"
  },

  // ── 4. Home Page Rows (Exact Order on Screen) ─────────────────────────────
  rows: [
    {
      id: "first-spells",
      title: "First Spells",
      subtitle: "Early Days",
      layout: "progress",
      itemIds: ["first-spark", "early-conversations", "first-adventures", "first-photos"]
    },
    {
      id: "memories-enchantment",
      title: "Memories Under Enchantment",
      subtitle: "Photos",
      layout: "poster",
      itemIds: ["golden-portraits", "cozy-evenings", "starlit-nights", "scarlet-journeys"]
    },
    {
      id: "mischief-managed",
      title: "Mischief Managed by Us",
      subtitle: "Funny Moments",
      layout: "landscape",
      itemIds: ["joke-1", "joke-2", "joke-3", "joke-4"]
    }
  ],

  // ── 5. Finale: Locked "Restricted Section" ────────────────────────────────
  restrictedSection: {
    eyebrow: "FINALE · AUTHORIZED ACCESS ONLY",
    title: "The Restricted Section",
    lockedDescription:
      "Some magic is kept behind lock and key. Enter the special date only the two of us know to unlock my personal video message for you.",
    // ★ SECRET DATE: Accepts DD/MM/YYYY, DD-MM-YYYY, or DDMMYYYY automatically!
    //   Example: "14/02/2024" matches "14/02/2024", "14-02-2024", and "14022024".
    secretDate: "29/09/2025",
    placeholder: "DD / MM / YYYY",
    hint: "Hint: The day our story officially began ✨",
    wrongDateMessage: "Access denied — Filch is watching! Try our special date again.",
    unlockedTitle: "Mischief Unlocked",
    unlockedMessage:
      "You always know the way to my heart. Press play to watch the personal message I recorded just for you.",
    // ★ Drop your personal video message in media/ and set its path below:
    videoMessage: {
      id: "restricted-final-video",
      title: "My Personal Message For You",
      subtitle: "Restricted Section · One-of-One Edition",
      // Change to "media/secret-message.mp4" once you add your video!
      src: "media/Riya/Movie on 29-12-26 at 22.39.mov",
      poster: "media/love-letters.jpg",
      date: "For Your Eyes Only",
      note: "Replace media/secret-message.mp4 with your recorded video message so it plays right here when she enters the secret date."
    }
  },

  // ── Catalog: Episodes, Photos & Inside Jokes ──────────────────────────────
  catalog: [
    // Flagship hero item
    {
      id: "our-story",
      title: "The Girl Who Stole My Heart",
      navGroup: "moments",
      isOriginal: true,
      badge: "FEATURED",
      match: "100% Match",
      year: "2024",
      rating: "FOREVER",
      quality: "4K HDR",
      genres: ["Romance", "Magic", "Our Story"],
      poster: "media/hero-common-room.jpg",
      backdrop: "media/Riya/IMG20261224140836.jpg",
      description:
        "Our flagship feature. Drop your favorite video together into media/ and set hero.video in js/data.js so it plays live behind the gold candlelit title.",
      cast: "Her & Me",
      mood: "Golden, Warm, Unforgettable",
      defaultProgress: 60,
      seasons: [
        {
          id: "os-s1",
          label: "Season 1 · Our Highlights",
          episodes: [
            {
              id: "os-e1",
              title: "The Moment Everything Changed",
              type: "photo",
              src: "media/hero-common-room.jpg",
              poster: "media/hero-common-room.jpg",
              duration: "Photo",
              date: "Chapter 1",
              description: "Where a normal day unexpectedly turned into the start of my favorite story."
            },
            {
              id: "os-e2",
              title: "Cozy Lights & Loud Laughs",
              type: "photo",
              src: "media/cozy-date.jpg",
              poster: "media/cozy-date.jpg",
              duration: "Photo",
              date: "Chapter 2",
              description: "Every coffee run and rainy afternoon feels twice as warm with you."
            },
            {
              id: "os-e3",
              title: "Under the Starlit Sky",
              type: "photo",
              src: "media/starlit-lake.jpg",
              poster: "media/starlit-lake.jpg",
              duration: "Photo",
              date: "Chapter 3",
              description: "Quiet views, big dreams, and knowing I never want to do life with anyone else."
            }
          ]
        }
      ]
    },

    // ── ROW 1: First Spells (Early Days) ────────────────────────────────────
    {
      id: "first-spark",
      title: "The First Spark",
      navGroup: "first-spells",
      isOriginal: true,
      badge: "EPISODE 1",
      match: "100% Match",
      year: "2024",
      rating: "EARLY DAYS",
      quality: "HD",
      genres: ["First Spells", "Beginning"],
      poster: "media/Riya/IMG-20261109-WA0006.jpg",
      backdrop: "media/Riya/IMG-20261109-WA0006.jpg",
      description: "The very first time we talked—and how quickly I realized you were completely different from anyone else.",
      cast: "Just You BabyGirl❤️",
      mood: "Butterflies & Magic",
      defaultProgress: 75,
      seasons: [
        {
          id: "fs-s1",
          label: "Early Chapters",
          episodes: [
            {
              id: "fs-e1",
              title: "Day One",
              type: "photo",
              src: "media/Riya/IMG_20261107_134927_054.jpg",
              poster: "media/Riya/IMG_20261107_134927_054.jpg",
              duration: "Photo",
              date: "18/09/2025",
              description: "I was eating my snacks as i felt this girl was warning me to not use phone in dining hall."
            },
            {
              id: "fs-e2",
              title: "Our Routine",
              type: "photo",
              src: "media/Riya/IMG-20261218-WA0239_1.jpg",
              poster: "media/Riya/IMG-20261218-WA0239_1.jpg",
              duration: "Photo",
              date: "24/09/2025",
              description: "Walking with you after lunch sharing BlackCoffee Together literally became our routine."
            }
          ]
        }
      ]
    },

    {
      id: "early-conversations",
      title: "2 AM Owl Post",
      navGroup: "first-spells",
      isOriginal: false,
      badge: "EARLY DAYS",
      match: "99% Match",
      year: "2025",
      rating: "SWEET",
      quality: "HD",
      genres: ["Texts", "First Spells"],
      poster: "media/Riya/IMG-20261227-WA0081.jpg",
      backdrop: "media/Riya/IMG-20261227-WA0081.jpg",
      description: "The message that made me smile at my screen for ten straight minutes",
      cast: "Her & Me",
      mood: "Giddy, Warm, Nostalgic",
      defaultProgress: 48,
      seasons: [
        {
          id: "ec-s1",
          label: "Favorite Early Notes",
          episodes: [
            {
              id: "ec-e1",
              title: "you answered a set of questions.",
              type: "photo",
              src: "media/Riya/Screenshot_2026-09-13-01-32-37-62_1c337646f29875672b5a61192b9010f9.jpg",
              poster: "media/Riya/Screenshot_2026-09-13-01-32-37-62_1c337646f29875672b5a61192b9010f9.jpg",
              duration: "Note",
              description: ""
            }
          ]
        }
      ]
    },

    {
      id: "first-adventures",
      title: "First Date Magic",
      navGroup: "first-spells",
      isOriginal: true,
      badge: "CLASSIC",
      match: "100% Match",
      year: "2026",
      rating: "ICONIC",
      quality: "4K",
      genres: ["First Date", "Coffee", "Walks"],
      poster: "media/Riya/IMG20261218143354.jpg",
      backdrop: "media/Riya/IMG20261218143354.jpg",
      description: "A warm drink, uncontrollable smiles, and wishing the evening had one more hour.",
      cast: "Her & Me",
      mood: "Cozy, Excited, Perfect",
      defaultProgress: 34,
      seasons: [
        {
          id: "fa-s1",
          label: "Date #1",
          episodes: [
            {
              id: "fa-e1",
              title: "Warm Mugs & Easy Laughter",
              type: "photo",
              src: "media/Riya/IMG20261218143603.jpg",
              poster: "media/Riya/IMG20261218143603.jpg",
              duration: "Photo",
              date: "First Date",
              description: "Our first real outing best moment ever and cant forget the ''CAB'' fun😝😝."
            }
          ]
        }
      ]
    },

    {
      id: "first-photos",
      title: "BIRTHDAY DATE Together!!!!!",
      navGroup: "first-spells",
      isOriginal: false,
      badge: "BIRTHDAY Date",
      match: "98% Match",
      year: "2026",
      rating: "ADVENTURE",
      quality: "HD",
      genres: ["Birthday", "Stunning"],
      poster: "media/Riya/IMG20261224141024.jpg",
      backdrop: "media/Riya/IMG20261224141024.jpg",
      description: "Our own Hogwarts Moment, playlists on repeat, and zero stress about the world.",
      cast: "Birthday Partners",
      mood: "Free, Bright, Cinematic",
      defaultProgress: 20,
      seasons: [
        {
          id: "fp-s1",
          label: "Early Getaway",
          episodes: [
            {
              id: "fp-e1",
              title: "LakeSide Cafe",
              type: "video",
              src: "media/Riya/VID20261224135406.mp4",
              poster: "media/Riya/IMG20261224141018.jpg",
              duration: "Photo",
              date: "27/12/2026",
              description: ""
            }
          ]
        }
      ]
    },

    // ── ROW 2: Memories Under Enchantment (Photos) ──────────────────────────
    {
      id: "golden-portraits",
      title: "Her Golden Hour",
      navGroup: "photos",
      isOriginal: true,
      badge: "PHOTOS",
      match: "100% Match",
      year: "2026",
      rating: "FAVORITE",
      quality: "4K",
      genres: ["Portraits", "Solo Favorites"],
      poster: "media/Riya/IMG20261224141703.jpg",
      backdrop: "media/Riya/IMG20261224141703.jpg",
      description: "A curated gallery of my all-time favorite photos of you—effortless smiles, golden lighting, and pure main-character energy.",
      cast: "Starring Her",
      mood: "Radiant, Timeless",
      defaultProgress: 0,
      seasons: [
        {
          id: "gp-s1",
          label: "Photo Gallery",
          episodes: [
            {
              id: "gp-e1",
              title: "The One I Keep Staring At",
              type: "photo",
              src: "media/Riya/IMG20261224142849.jpg",
              poster: "media/Riya/IMG20261224142849.jpg",
              duration: "Photo",
              date: "Favorite #1",
              description: "My lock-screen worthy favorite photo of you."
            },
            {
              id: "gp-e2",
              title: "Pure Magic Candid",
              type: "photo",
              src: "media/Riya/IMG-20261109-WA0005.jpg",
              poster: "media/Riya/IMG-20261109-WA0005.jpg",
              duration: "Photo",
              date: "Favorite #2",
              description: "You didn't even know I took this one—and it's still unbeatable."
            }
          ]
        }
      ]
    },

    {
      id: "cozy-evenings",
      title: "Butterbeer & Blankets",
      navGroup: "photos",
      isOriginal: false,
      badge: "ALBUM",
      match: "100% Match",
      year: "2024",
      rating: "COZY",
      quality: "4K",
      genres: ["Dates", "Food", "Cozy"],
      poster: "media/Riya/IMG-20261218-WA0242.jpg",
      backdrop: "media/Riya/IMG-20261218-WA0242.jpg",
      description: "Every café stop, cozy dinner, and movie-night snapshot where life felt slowed down just right.",
      cast: "Her & Me",
      mood: "Warm, Soft, Home",
      defaultProgress: 0,
      seasons: [
        {
          id: "ce-s1",
          label: "Cozy Frames",
          episodes: [
            {
              id: "ce-e1",
              title: "Afternoon Mood",
              type: "photo",
              src: "media/Riya/IMG20261224140921.jpg",
              poster: "media/Riya/IMG20261224140921.jpg",
              duration: "Photo",
              date: "Snapshot 1",
              description: "Good coffee, better company."
            }
          ]
        }
      ]
    },

    {
      id: "starlit-nights",
      title: "Evening Glows",
      navGroup: "photos",
      isOriginal: true,
      badge: "PHOTOS",
      match: "99% Match",
      year: "20265",
      rating: "DREAMY",
      quality: "4K HDR",
      genres: ["Night Views", "Memories"],
      poster: "media/Riya/IMG20261228183104.jpg",
      backdrop: "media/Riya/IMG20261228183104.jpg",
      description: "Quick Dressed-up date and celebrations captured forever.",
      cast: "Her & Me",
      mood: "Romantic, Glowing",
      defaultProgress: 0,
      seasons: [
        {
          id: "sn-s1",
          label: "Golden Nights",
          episodes: [
            {
              id: "sn-e1",
              title: "Candlelit Evening",
              type: "photo",
              src: "media/Riya/IMG20261218143354.jpg",
              poster: "media/Riya/IMG20261218143354.jpg",
              duration: "Photo",
              description: "One of those evenings we talked about for weeks afterwards."
            }
          ]
        }
      ]
    },

    {
      id: "scarlet-journeys",
      title: "Escapes",
      navGroup: "photos",
      isOriginal: false,
      badge: "",
      match: "99% Match",
      year: "2026",
      rating: "WANDERLUST",
      quality: "4K",
      genres: ["Trips", "Landscapes"],
      poster: "media/Riya/IMG20261218143805.jpg",
      backdrop: "media/Riya/IMG20261218143805.jpg",
      description: "With you every moment feels special.",
      cast: "The Duo",
      mood: "Dreamy, Wild, Free",
      defaultProgress: 0,
      seasons: [
        {
          id: "sj-s1",
          label: "Travel Album",
          episodes: [
            {
              id: "sj-e1",
              title: "Chasing Twilight",
              type: "video",
              src: "media/Riya/VID-20261228-WA0034.mp4",
              poster: "media/Riya/IMG20261228183112.jpg",
              duration: "Photo",
              date: "Stop 1",
            }
          ]
        }
      ]
    },

    // ── ROW 3: Mischief Managed by Us (Inside Jokes) ────────────────────────
    {
      id: "joke-1",
      title: "Funny Moment #1: ",
      navGroup: "jokes",
      isOriginal: true,
      badge: "Funny Moment",
      match: "100% Match",
      year: "Ongoing",
      rating: "UNHINGED",
      quality: "HD",
      genres: ["Comedy", "Funny Moment"],
      poster: "media/Riya/IMG20261228181820.jpg",
      backdrop: "media/Riya/IMG20261228181820.jpg",
      description: "Swap this title and description with that one quote, meme, or chaotic moment nobody else understands except you two.",
      cast: "Us Being Ridiculous",
      mood: "Chaotic Good",
      defaultProgress: 0,
      seasons: [
        {
          id: "j1-s1",
          label: "The Lore",
          episodes: [
            {
              id: "j1-e1",
              title: "How It Started",
              type: "video",
              src: "media/Riya/VID20261224105246.mp4",
              poster: "media/Riya/Screenshot_2026-12-09-10-00-57-58_6012fa4d4ddec268fc5c7112cbb265e7.jpg",
              duration: "Story",
              date: "Joke #1",
            }
          ]
        }
      ]
    },

    {
      id: "joke-2",
      title: "Funny Moment #2",
      navGroup: "jokes",
      isOriginal: false,
      badge: "CHAOS",
      match: "100% Match",
      year: "Classic",
      rating: "NO CONTEXT",
      quality: "HD",
      genres: ["Laughs", "Memories"],
      poster: "media/Riya/Screenshot_2026-12-12-12-32-44-21_1c337646f29875672b5a61192b9010f9.jpg",
      backdrop: "media/Riya/Screenshot_2026-12-12-12-32-44-21_1c337646f29875672b5a61192b9010f9.jpg",
      description: "Perfect slot for that funny travel disaster, mispronounced word, or legendary late-night detour.",
      cast: "Her & Me",
      mood: "Can't Breathe Laughing",
      defaultProgress: 0,
      seasons: [
        {
          id: "j2-s1",
          label: "The Evidence",
          episodes: [
            {
              id: "j2-e1",
              title: "Still Funny",
              type: "photo",
              src: "media/Riya/VID-20261218-WA0001.mp4",
              poster: "media/Riya/Screenshot_2026-12-12-12-32-44-21_1c337646f29875672b5a61192b9010f9.jpg",
              duration: "Photo",
              date: "Joke #2",
            }
          ]
        }
      ]
    },

    {
      id: "joke-3",
      title: "Funny Moment #3",
      navGroup: "jokes",
      isOriginal: true,
      badge: "RUNNING GAG",
      match: "99% Match",
      year: "Every Week",
      rating: "ICONIC",
      quality: "HD",
      genres: ["Silly", "Daily Life"],
      poster: "media/Riya/IMG20261224142946.jpg",
      backdrop: "media/Riya/IMG20261224142946.jpg",
      description: "The nickname, catchphrase, or overly dramatic reaction that officially lives rent-free in our heads.",
      cast: "Chief Mischief Makers",
      mood: "Playful & Ridiculous",
      defaultProgress: 0,
      seasons: [
        {
          id: "j3-s1",
          label: "Hall of Fame",
          episodes: [
            {
              id: "j3-e1",
              title: "Peak Comedy Moment",
              type: "video",
              src: "media/Riya/VID20261224135523.mp4",
              poster: "media/Riya/IMG20261224142946.jpg",
              duration: "Note",
            }
          ]
        }
      ]
    },

    {
      id: "joke-4",
      title: "Funny Moment #4:",
      navGroup: "jokes",
      isOriginal: false,
      badge: "TOP SECRET",
      match: "100% Match",
      year: "Forever",
      rating: "CERTIFIED",
      quality: "HD",
      genres: ["Funny Moment", "Blunders"],
      poster: "media/Riya/IMG20261228133111.jpg",
      backdrop: "media/Riya/IMG20261228133111.jpg",
      description: "One more secret laugh only the two of us get—no muggles allowed.",
      cast: "Just Us",
      mood: "Unforgettable",
      defaultProgress: 0,
      seasons: [
        {
          id: "j4-s1",
          label: "Secret Files",
          episodes: [
            {
              id: "j4-e1",
              title: "The Unspoken Rule",
              type: "video",
              src: "media/Riya/VID-20261228-WA0038.mp4",
              poster: "media/Riya/IMG20261228133111.jpg",
              duration: "Story",
              date: "Joke #4",
            }
          ]
        }
      ]
    }
  ]
};
