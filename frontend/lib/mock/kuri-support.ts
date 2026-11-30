/** shortcut: keyword answers from a fixed list, nothing goes to a person. Swap kuriAnswer for real support later. */

export const KURI_HANDOFF =
  "I'm not sure about that one yet. Please wait, someone from the ChargeX team will get back to you shortly.";

/** Suggested questions shown as chips in the chat. */
export const KURI_SUGGESTIONS = ["How do I rent a battery?", "How do I return it?", "Is there a late fee?", "How do I pay?"];

// First match wins, so specific topics go before broad ones.
const ANSWERS: { words: string[]; answer: string }[] = [
  {
    words: ["human", "agent", "person", "staff", "someone", "complain", "refund"],
    answer: "Got it, this one needs a person. Please wait, someone from the ChargeX team will get back to you shortly.",
  },
  {
    words: ["late", "overdue", "fee", "penalty", "extra"],
    answer: "Late returns cost the hourly price for each started hour past the due time. You pay it when you bring the battery back.",
  },
  {
    words: ["return", "bring back", "give back", "drop"],
    answer: "Take the battery to any ChargeX kiosk before it's due. Your due time is on your home screen under Upcoming.",
  },
  {
    words: ["rent", "renting", "rental", "lease", "borrow", "get a battery", "find"],
    answer: "Tap Find battery at the bottom, pick a kiosk on the map, choose how long you need it, then confirm.",
  },
  {
    words: ["pay", "paying", "payment", "price", "cost", "gcash", "how much", "money"],
    answer: "You pay per hour, and you see the price before you confirm. Payments are a demo for now, so no real money moves.",
  },
  {
    words: ["broken", "damage", "fault", "not working", "accident", "smoke"],
    answer: "Stop riding and keep safe. Bring the battery to the nearest kiosk. If you can't, someone from the team will get back to you shortly.",
  },
  {
    words: ["charge", "charging", "low", "dead", "empty", "swap"],
    answer: "Running low? Swap it at any kiosk. I turn amber at 20% to remind you.",
  },
  {
    words: ["kiosk", "where", "near", "nearest", "map", "location"],
    answer: "Open the map to see kiosks near you and how many batteries each one has.",
  },
  { words: ["thank", "salamat", "ty"], answer: "You're welcome! Ride safe." },
  { words: ["hi", "hello", "hey", "kumusta", "good morning"], answer: "Hi! Ask me about renting, returning, charging, or paying." },
];

/** First topic with a matching keyword, or the hand-off line. */
export function kuriAnswer(question: string): string {
  const text = ` ${question.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ")} `;
  // Short words must match whole ("hi" isn't "history"); longer ones can be a prefix.
  const has = (word: string) => text.includes(` ${word} `) || (word.length >= 5 && text.includes(` ${word}`));
  return ANSWERS.find(({ words }) => words.some(has))?.answer ?? KURI_HANDOFF;
}
