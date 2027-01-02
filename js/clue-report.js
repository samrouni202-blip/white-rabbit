/*
 * Turns what you did in the three cases into the clue report.
 * footprints.js saves what you did. This only reads it and works out what a stranger could guess.
 */
class ClueReport {
    static STORAGE_KEY = "footprints";
    static PLACES = /teacup|mill st|lantern|garden lane|bridge/;
    static PEOPLE = /hatter|dormouse|knave|duchess|cook|hare|rabbit/;

    /* What going back to a page says about you, by site. */
    static PAGE_GUESSES = {
        "Town Cameras": "You’re keeping an eye on somebody.",
        "Chirper": "You know whoever posted it.",
        "Lookinglass": "You know whoever took the photo.",
        "Teapot": "You’re one of the neighbours.",
    };

    constructor() {
        this.footprints = this.load();
        this.topSearch = this.findTopSearch();
        this.topPage = this.findTopPage();
    }

    load() {
        const empty = {
            started: 0,
            finished: 0,
            timePlayed: 0,
            searches: [],
            pages: {},
            circled: 0,
            rubbedOut: 0,
            wrongNames: [],
            hints: 0,
        };

        try {
            return { ...empty, ...JSON.parse(localStorage.getItem(ClueReport.STORAGE_KEY)) };
        } catch {
            return empty;
        }
    }


    /* ---------- What stands out ---------- */

    /* A place you searched more than once says the most. After that, whatever you searched most. */
    findTopSearch() {
        const counts = new Map();

        for (const search of this.footprints.searches) {
            const text = search.toLowerCase();
            counts.set(text, (counts.get(text) ?? 0) + 1);
        }

        const searches = [...counts].map(([text, times]) => {
            const isPlace = ClueReport.PLACES.test(text);
            return { text, times, isPlace, isHome: isPlace && times > 1 };
        });

        searches.sort((a, b) => b.isHome - a.isHome || b.times - a.times);
        return searches[0] ?? null;
    }

    findTopPage() {
        const pages = Object.values(this.footprints.pages).sort((a, b) => b.times - a.times);
        return pages[0]?.times > 1 ? pages[0] : null;
    }

    get usualTime() {
        const start = new Date(this.footprints.started);
        const hour = start.getHours();
        let part = "evening";

        if (hour < 5) {
            part = "night";
        } else if (hour < 12) {
            part = "morning";
        } else if (hour < 17) {
            part = "afternoon";
        }

        return `${ClueReport.dayName(start)} ${part}s`;
    }


    /* ---------- The rows ---------- */

    /* Each row is { id, heading, fact, guess }. Anything you didn't do is left out. */
    getRows() {
        return [
            this.timeRow(),
            this.searchRow(),
            this.pageRow(),
            this.blameRow(),
            this.circleRow(),
        ].filter(Boolean);
    }

    timeRow() {
        const { started, finished } = this.footprints;

        if (!started) {
            return null;
        }

        const start = new Date(started);
        let fact = `You started at ${ClueReport.clock(start)} on a ${ClueReport.dayName(start)}`;

        if (finished) {
            const end = new Date(finished);
            const isSameDay = start.toDateString() === end.toDateString();
            fact += ` and finished at ${ClueReport.clock(end)}`;
            fact += isSameDay ? "" : ` on a ${ClueReport.dayName(end)}`;
        }

        return {
            id: "time",
            heading: "When you play",
            fact: `${fact}.`,
            guess: `You’re usually free on ${this.usualTime}.`,
        };
    }

    searchRow() {
        if (!this.topSearch) {
            return null;
        }

        const { text, times, isPlace, isHome } = this.topSearch;
        let guess = "What’s on your mind.";

        if (isHome) {
            guess = "You live near there.";
        } else if (isPlace) {
            guess = "You’re planning to go there.";
        } else if (ClueReport.PEOPLE.test(text)) {
            guess = "You know them, or you’d like to.";
        }

        return {
            id: "search",
            heading: "What you searched",
            fact: times > 1 ? `You searched “${text}” ${times} times.` : `The first thing you searched was “${text}”.`,
            guess,
        };
    }

    pageRow() {
        if (!this.topPage) {
            return null;
        }

        const { title, site, times } = this.topPage;

        return {
            id: "page",
            heading: "What you went back to",
            fact: `You opened “${title}” ${times} times.`,
            guess: ClueReport.PAGE_GUESSES[site] ?? "You know somebody in the story.",
        };
    }

    blameRow() {
        const { wrongNames } = this.footprints;
        const heading = "Who you blamed";

        if (wrongNames.length === 0) {
            return { id: "blame", heading, fact: "Nobody innocent.", guess: "You’re careful about what you say." };
        }

        const [first] = wrongNames;
        const isOnce = wrongNames.length === 1;
        const times = isOnce ? "once" : `${wrongNames.length} times`;

        return {
            id: "blame",
            heading,
            fact: `You got it wrong ${times}. ${isOnce ? "You" : "First, you"} said ${first.name}, in case 0${first.case}.`,
            guess: first.case === 2 ? "You’ve had trouble with that shop before." : "You two don’t get on.",
        };
    }

    circleRow() {
        const { circled, rubbedOut } = this.footprints;

        if (circled === 0) {
            return null;
        }

        const things = `${circled} ${circled === 1 ? "thing" : "things"}`;

        if (rubbedOut === 0) {
            return { id: "circle", heading: "What you circled", fact: `You circled ${things}.`, guess: "You notice small things." };
        }

        return {
            id: "circle",
            heading: "What you rubbed out",
            fact: `You circled ${things} and rubbed out ${rubbedOut}.`,
            guess: "You’ve got something to hide. Deleting it didn’t delete the copy in here.",
        };
    }


    /* ---------- Put together ---------- */

    /* One sentence from everything that isn't blacked out. */
    putTogether(blackedOut) {
        const canSee = (id) => !blackedOut.includes(id);
        const { started, wrongNames } = this.footprints;
        const bits = [];

        if (this.topSearch?.isHome && canSee("search")) {
            bits.push(`probably lives near ${ClueReport.capitalize(this.topSearch.text)}`);
        }

        if (started && canSee("time")) {
            bits.push(`is online on ${this.usualTime}`);
        }

        if (this.topPage && canSee("page")) {
            bits.push(`kept going back to “${this.topPage.title}”`);
        } else if (this.topSearch && !this.topSearch.isHome && canSee("search")) {
            bits.push(`was looking for “${this.topSearch.text}”`);
        }

        if (wrongNames.length > 0 && canSee("blame")) {
            bits.push(`blamed ${wrongNames[0].name} first`);
        }

        if (bits.length === 0) {
            return "Not much. It could be anybody.";
        }

        const last = bits.pop();
        return `Somebody ${bits.length > 0 ? `${bits.join(", ")} and ${last}` : last}.`;
    }

    getStats() {
        const { timePlayed, pages, hints } = this.footprints;
        const minutes = Math.max(1, Math.round(timePlayed / 60000));
        const opened = Object.values(pages).reduce((total, { times }) => total + times, 0);

        return [
            ["Cases solved", "3"],
            ["Time taken", minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} h ${minutes % 60} min`],
            ["Pages opened", String(opened)],
            ["Hints", hints > 0 ? String(hints) : "None"],
        ];
    }


    /* ---------- Small helpers ---------- */

    static clock(date) {
        const pad = (number) => String(number).padStart(2, "0");
        return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
    }

    static dayName(date) {
        return date.toLocaleDateString("en", { weekday: "long" });
    }

    static capitalize(text) {
        return text.replace(/(^| )[a-z]/g, (letter) => letter.toUpperCase());
    }
}
