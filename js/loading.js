
/*
 * Loading screen.
 * Shows one tip while the desk loads, blacks it out again, then opens the desk.
 */

const TIPS = [
    // Each string is one line on the page. Keep lines under about 24 letters
    // and use three at most, or they won't fit on a phone.
    ["Check when a photo was", "posted, not just what", "it shows."],
    ["One source is a hint.", "Two that don’t copy", "each other are a lead."],
    ["Look past the person.", "Street signs and shops", "give away the place."],
    ["Save what you find.", "Posts get deleted."],
    ["A brand new account", "with a long history?", "Look twice."],
    ["If it needs a password", "it isn’t public.", "Leave it alone."],
    ["Know the exact words?", "Put them in quotes", "when you search."],
    ["Same username on two", "sites? It might be", "the same person."],
    ["Check the shadows.", "They hint at the time", "of day."],
    ["Search the photo too.", "It may be older than", "the post says."],
    ["Write down where you", "found it, and when."],
    ["Not sure yet? Say so.", "A guess isn’t proof."],
];

class LoadingScreen {
    static NEXT_PAGE = "desk.html";
    static TIP_TIME = 5000;
    static COVER_TIME = 450;
    static GIVE_UP_AFTER = 10000;
    static STORAGE_KEY = "tipsLeft";

    constructor() {
        this.tip = document.getElementById("tip");
        this.status = document.getElementById("status");
        this.retry = document.getElementById("retry");
    }

    async start() {
        this.retry.addEventListener("click", () => window.location.reload());
        this.showTip(this.takeTip());

        // The tip always gets its full time, even if the desk is ready sooner.
        const [deskIsReady] = await Promise.all([
            this.loadDesk(),
            this.wait(LoadingScreen.TIP_TIME),
        ]);

        if (!deskIsReady) {
            this.showError();
            return;
        }

        this.tip.classList.add("tip--covered");
        await this.wait(LoadingScreen.COVER_TIME);

        // replace() keeps this page out of the history, so the back button
        // on the desk goes to the intro and not to the loading screen.
        window.location.replace(LoadingScreen.NEXT_PAGE);
    }

    /* Picks a random tip. Every tip is used once before any of them repeat. */
    takeTip() {
        const saved = JSON.parse(sessionStorage.getItem(LoadingScreen.STORAGE_KEY) ?? "[]");

        // Drops old numbers in case the list above got shorter.
        let left = saved.filter((number) => number < TIPS.length);
        if (left.length === 0) {
            left = [...TIPS.keys()];
        }

        const [number] = left.splice(Math.floor(Math.random() * left.length), 1);
        sessionStorage.setItem(LoadingScreen.STORAGE_KEY, JSON.stringify(left));
        return TIPS[number];
    }

    showTip(lines) {
        this.tip.replaceChildren();

        for (const text of lines) {
            const line = document.createElement("span");
            line.className = "tip__line";
            line.textContent = text;

            // The space stops screen readers from joining two lines into one word.
            this.tip.append(line, " ");
        }
    }

    /* Fetches the desk early, so we know it is there before we leave. */
    async loadDesk() {
        // Browsers block fetch when the page is opened straight from a folder.
        if (window.location.protocol === "file:") {
            return true;
        }

        try {
            const response = await fetch(LoadingScreen.NEXT_PAGE, {
                signal: AbortSignal.timeout(LoadingScreen.GIVE_UP_AFTER),
            });
            return response.ok;
        } catch {
            return false;
        }
    }

    showError() {
        this.status.textContent = "Your desk didn’t load. Check your connection and try again.";
        this.retry.hidden = false;
    }

    wait(milliseconds) {
        return new Promise((resolve) => setTimeout(resolve, milliseconds));
    }
}

new LoadingScreen().start();



