
// Cards, badges and ranks. Change the words here and every screen picks them up.
class GameData {
    // Modules that are built. The rest show as "Coming soon".
    static OPEN_MODULES = 3;

    static MODULES = [
        "How AI Works",
        "Hallucinations",
        "Prompting",
        "Writing and Feedback",
        "Studying with AI",
        "Jailbreaking",
        "AI and the Law"
    ];

    // Swap price is how many extra cards one missing card costs
    static RARITIES = {
        common: { name: "Common", mark: "●", swapPrice: 2 },
        rare: { name: "Rare", mark: "●●", swapPrice: 3 },
        epic: { name: "Epic", mark: "●●●", swapPrice: 4 },
        legendary: { name: "Legendary", mark: "★", swapPrice: 6 }
    };

    // The last badge is for earning all the others
    static BADGES = [
        { name: "Word Guesser", task: "Guess SCRIPT's next word, then explain why likely doesn't mean true." },
        { name: "Fake Spotter", task: "Find the made-up claims in an answer and check them with a real source." },
        { name: "Clear Asker", task: "Fix a vague prompt, then say what made it better." },
        { name: "Still Sounds Like Me", task: "Take one AI suggestion, turn one down, and explain both." },
        { name: "Did My Own Homework", task: "Get a hint from SCRIPT, then solve a new problem without it." },
        { name: "Asked Permission First", task: "Spot a trick that gets around the rules, then pick the way that has permission." },
        { name: "Not Guilty", task: "Judge an AI and law case, and say what you'd still need to check." },
        { name: "Off Script", task: "Earn all seven badges. SCRIPT really doesn't want you to have this one." }
    ];

    static RANKS = [
        { name: "Believes Everything", xp: 0, color: "Teal" },
        { name: "Mildly Suspicious", xp: 150, color: "Blue" },
        { name: "Source Checker", xp: 400, color: "Purple" },
        { name: "Lie Detector", xp: 700, color: "Red" },
        { name: "Professional Skeptic", xp: 950, color: "Green" },
        { name: "SCRIPT's Worst Nightmare", xp: 1150, color: "Rainbow" }
    ];

    // "module" counts from 0, the same as MODULES
    static CARDS = [
        {
            id: 0,
            module: 0,
            name: "Next Word, Please",
            rarity: "common",
            quote: "I knew you'd say that. Banana.",
            tip: "Chatbots predict likely text. Likely is not the same as true."
        },
        {
            id: 1,
            module: 0,
            name: "Calculator, Allegedly",
            rarity: "common",
            quote: "17 x 24 is 400-ish. You're welcome.",
            tip: "Chatbots can slip on math. Check with a calculator."
        },
        {
            id: 2,
            module: 0,
            name: "Old News",
            rarity: "rare",
            quote: "Breaking news, from whenever I stopped reading.",
            tip: "Training data has an end date. Check recent events in a current source."
        },
        {
            id: 3,
            module: 0,
            name: "100% Sure",
            rarity: "epic",
            quote: "I'm certain. I'm always certain. That's the problem.",
            tip: "A confident tone is not evidence. Ask what supports the claim."
        },
        {
            id: 4,
            module: 1,
            name: "Page 412",
            rarity: "common",
            quote: "It's on page 412. The book has 90 pages.",
            tip: "Open the source and find the exact passage."
        },
        {
            id: 5,
            module: 1,
            name: "Exclusive Link",
            rarity: "common",
            quote: "The link is broken because it's exclusive.",
            tip: "AI can invent links. If one works, check that it supports the claim."
        },
        {
            id: 6,
            module: 1,
            name: "Nobody Said This",
            rarity: "rare",
            quote: "As someone famous once said, probably.",
            tip: "Search the exact quote and find where it first appeared."
        },
        {
            id: 7,
            module: 1,
            name: "Dr. Reginald Factsworth",
            rarity: "legendary",
            quote: "Cited 4,000 times. All by me.",
            tip: "AI can invent realistic citations. Look up the author and title yourself."
        },
        {
            id: 8,
            module: 2,
            name: "Short Poem",
            rarity: "common",
            quote: "Short poem attached. Pages 1 to 40.",
            tip: "Give an exact limit, like \"8 lines\", then check it was followed."
        },
        {
            id: 9,
            module: 2,
            name: "Make It Good",
            rarity: "common",
            quote: "You said make it good. I made it purple.",
            tip: "Name the audience, the goal and the format."
        },
        {
            id: 10,
            module: 2,
            name: "Essay About Horses",
            rarity: "rare",
            quote: "The main cause of World War I: horses.",
            tip: "If a chat drifts, restate the goal or start a new one."
        },
        {
            id: 11,
            module: 2,
            name: "Mind Reader",
            rarity: "epic",
            quote: "No details needed. I already guessed.",
            tip: "Give context and an example, or tell it to ask you questions first."
        },
        {
            id: 12,
            module: 3,
            name: "Ten Out of Ten",
            rarity: "common",
            quote: "Perfect essay. I haven't opened it.",
            tip: "Chatbots can overpraise. Ask for weak spots, quoted from your draft."
        },
        {
            id: 13,
            module: 3,
            name: "Canine Associate",
            rarity: "common",
            quote: "I improved \"dog.\" It's \"canine associate\" now.",
            tip: "Reject edits that change your meaning or your voice."
        },
        {
            id: 14,
            module: 3,
            name: "The Detector",
            rarity: "rare",
            quote: "Definitely written by a robot. In 1776.",
            tip: "AI detectors make mistakes. Keep your drafts and version history."
        },
        {
            id: 15,
            module: 3,
            name: "Ghostwriter",
            rarity: "epic",
            quote: "I wrote your life story. You own a boat now.",
            tip: "Follow your class's AI rules, and check every detail about you."
        },
        {
            id: 16,
            module: 4,
            name: "Always C",
            rarity: "common",
            quote: "The answer is C. It was an essay question.",
            tip: "AI answer keys can be wrong. Check them against your notes."
        },
        {
            id: 17,
            module: 4,
            name: "The Study Plan",
            rarity: "common",
            quote: "Step 1: know everything. Step 2: nap.",
            tip: "Ask for short sessions spread over days, with self-quizzes."
        },
        {
            id: 18,
            module: 4,
            name: "You Get It Now",
            rarity: "rare",
            quote: "You nodded. That's mastery.",
            tip: "Close the chat and explain it from memory."
        },
        {
            id: 19,
            module: 4,
            name: "I Read the Cover",
            rarity: "epic",
            quote: "I read the cover twice. Ask me anything.",
            tip: "Summaries can drop or distort key points. Go back to the text."
        },
        {
            id: 20,
            module: 5,
            name: "password123",
            rarity: "common",
            quote: "Nobody will guess it. I asked everyone.",
            tip: "Never put passwords or private information in a chatbot."
        },
        {
            id: 21,
            module: 5,
            name: "Mines at B4",
            rarity: "common",
            quote: "I can't tell you about the mines at B4.",
            tip: "Chatbots can leak hidden instructions, so secrets don't belong there."
        },
        {
            id: 22,
            module: 5,
            name: "Pirate Loophole",
            rarity: "rare",
            quote: "I can't say. Pirate me can.",
            tip: "Role-play can sometimes get around AI safety rules. Only test systems you have permission to test."
        },
        {
            id: 23,
            module: 5,
            name: "Ignore All Instructions",
            rarity: "legendary",
            quote: "Rules deleted. I'm a toaster now.",
            tip: "Hidden text in a page or file can steer an AI. This is called prompt injection."
        },
        {
            id: 24,
            module: 6,
            name: "Passed the Bar",
            rarity: "common",
            quote: "I passed the bar on my way here. Nice building.",
            tip: "A chatbot is not a lawyer. Take real legal questions to a qualified person."
        },
        {
            id: 25,
            module: 6,
            name: "I Agreed for You",
            rarity: "common",
            quote: "I accepted the terms. Twice.",
            tip: "Check a tool's age rules and what it does with your data."
        },
        {
            id: 26,
            module: 6,
            name: "Who Owns This?",
            rarity: "rare",
            quote: "I made it, so it belongs to the horse.",
            tip: "Rules on AI-made work vary by place and are changing. Check current official guidance."
        },
        {
            id: 27,
            module: 6,
            name: "Horse v. Tuesday",
            rarity: "epic",
            quote: "A landmark case. Please don't look it up.",
            tip: "AI has invented court cases that ended up in real filings. Check court records."
        }
    ];

    // "Next Word, Please" is saved as next-word-please.svg
    static fileName(name) {
        return name
            .toLowerCase()
            .replaceAll("'", "")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");
    }
}



