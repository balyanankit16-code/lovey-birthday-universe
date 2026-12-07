// ============================================================================
// MASTER PERSONALIZATION CONFIGURATION
// ============================================================================

const musicFiles = import.meta.glob("../assets/music/*.{mp3,wav,ogg,m4a}", {
  eager: true,
  import: "default",
});
const detectedAudioUrl = Object.values(musicFiles)[0] || null;

export const SITE_CONFIG = {
  siteTitle: "A Little Universe for Lovey 💗🧿",
  creatorName: "Ankit Balyan",
  friendFullName: "Aaryan Choudhary",
  nickname: "Lovey 💗🧿",
  shortNickname: "Lovey",
  birthdayDate: "7 December",
  friendshipOrigin: "First Year of College",

  themeTagline:
    "Two idiots. Countless memories. Endless fights. One unbreakable friendship.",

  welcome: {
    line1: "Hey, Lovey 💗🧿",
    line2: "Guess what? Today is all about YOU.",
    line3: "Someone has prepared something special for you.",
    buttonText: "Open Your Surprise",
  },

  music: {
    audioSrc: detectedAudioUrl,
    songTitle: "Our Friendship Soundtrack 🎵",
    artistSubtitle: "For Aaryan • 7 December",
  },

  finale: {
    lines: [
      "Some friendships are difficult to explain.",
      "We fight, we argue, we irritate each other...",
      "But at the end of the day, we are still there for each other.",
    ],
    birthdayHeadline: "Happy Birthday, Aaryan!",
    subWish:
      "Stay the same kind, compassionate and amazing person you are.",
    signOff: "With love and endless friendship,",
    signature: "Ankit 💗🧿",
  },
};