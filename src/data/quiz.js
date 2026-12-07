// ============================================================================
// INTERACTIVE FRIENDSHIP QUIZ
// Edit questions, choices, and humorous responses anytime!
// ============================================================================

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "Who is more dramatic over the smallest things?",
    options: [
      { text: "Definitely Aaryan (Lovey)", points: 2, reaction: "100% accurate. Oscar-worthy performances daily." },
      { text: "Definitely Ankit", points: 1, reaction: "Okay fair, Ankit has his moments too!" },
      { text: "Both of us equally", points: 2, reaction: "Two drama queens in one friendship—iconic." },
      { text: "Neither, we are super calm", points: 0, reaction: "Be serious, even the stars are laughing at that lie." },
    ],
  },
  {
    id: 2,
    question: "Who gets angry first during a pointless argument?",
    options: [
      { text: "Aaryan—instant mode switch", points: 2, reaction: "Zero to hundred in 0.5 seconds!" },
      { text: "Ankit—loses patience fast", points: 2, reaction: "True, peace was never an option." },
      { text: "Whoever is hungry at that moment", points: 2, reaction: "Scientifically proven fact." },
      { text: "We never get angry", points: 0, reaction: "Error 404: Truth not found." },
    ],
  },
  {
    id: 3,
    question: "Who takes forever to reply to messages?",
    options: [
      { text: "Aaryan (Business days only)", points: 2, reaction: "Sent Monday, replied Thursday!" },
      { text: "Ankit (Reads and forgets)", points: 2, reaction: "Guilty as charged." },
      { text: "Both reply in 0.2 seconds when gossip starts", points: 2, reaction: "Now THAT is the real truth." },
      { text: "Always punctual", points: 0, reaction: "Nice try!" },
    ],
  },
  {
    id: 4,
    question: "Who is more likely to do something completely stupid?",
    options: [
      { text: "Aaryan leads, Ankit follows", points: 2, reaction: "Teamwork makes the chaos work." },
      { text: "Ankit leads, Aaryan encourages it", points: 2, reaction: "Zero voice of reason between us." },
      { text: "Both share one single brain cell", points: 2, reaction: "The official answer since first year!" },
      { text: "We only make wise decisions", points: 0, reaction: "Doubtful, very doubtful." },
    ],
  },
  {
    id: 5,
    question: "At the end of the day, who knows Aaryan better than anyone?",
    options: [
      { text: "Ankit, obviously 💗🧿", points: 2, reaction: "Always got your back, Lovey!" },
      { text: "Ankit (even when Aaryan won't admit it)", points: 2, reaction: "Unbreakable brotherhood." },
      { text: "Google search history", points: 1, reaction: "Close second, but Ankit still wins." },
      { text: "Nobody", points: 0, reaction: "Wrong! Ankit knows everything." },
    ],
  },
];

export const getQuizResult = (score, maxScore) => {
  const ratio = score / maxScore;
  if (ratio >= 0.8) {
    return {
      badge: "100% Certified Soul-Brothers 💗🧿",
      title: "Unbreakable Friendship Level!",
      description:
        "You passed with flying colors! No amount of arguments, late replies, or chaos can ever break this bond.",
    };
  }
  if (ratio >= 0.5) {
    return {
      badge: "Chaotic Best Friends 😂",
      title: "Certified Idiot Duo!",
      description:
        "A little bit of denial, a lot of irritation, and 100% genuine care underneath it all.",
    };
  }
  return {
    badge: "Suspicious Answers 👀",
    title: "Stop Lying on the Birthday Quiz!",
    description:
      "You clicked the polite answers, didn't you? Hit replay and tell the truth, Lovey!",
  };
};