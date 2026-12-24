/*
 * Case 01, The Tea Party.
 * Pick things up from the folder, circle what matters, and Alice tells you what to do next.
 */

// What Alice says when you pick something up.
const FIRST_LOOK = {
    receipt: "See something that matters? Click it to circle it.",
    photo: "You can circle things in photos too. Try the street sign.",
    note: "These are the people we need to check.",
};

// Everything you can circle, and what Alice says about it.
// The names match the data-clue attributes in case-01.html.
const CLUES = {
    address: "That’s where the café is.",
    time: "That’s the time that matters. Where was everyone at six?",
    table: "Worth remembering.",
    guests: "So the Rabbit wasn’t alone.",
    tea: "A pot each.",
    tarts: "Two of those as well.",
    sign: "Same street as the receipt.",
    clock: "Straight after the bill was paid.",
    rabbit: "Nobody else in sight.",
    lamp: "It’s just a lamp, I think.",
    hatter: "One to look up.",
    dormouse: "One to look up.",
    knave: "One to look up.",
    duchess: "One to look up.",
};

class CaseTable {
    static STORAGE_KEY = "case01";

    constructor() {
        this.alice = document.getElementById("alice");
        this.aliceTitle = document.getElementById("alice-title");
        this.aliceText = document.getElementById("alice-text");
        this.receiptButton = document.getElementById("receipt-button");
        this.clueButtons = document.querySelectorAll("[data-clue]");

        const saved = this.load();
        this.seen = new Set(saved.seen);
        this.circled = new Set(saved.circled);
    }

    start() {
        for (const button of document.querySelectorAll("[data-opens]")) {
            button.addEventListener("click", () => this.pickUp(button.dataset.opens));
        }

        for (const button of document.querySelectorAll("[data-close]")) {
            button.addEventListener("click", () => this.putBack());
        }

        for (const dialog of document.querySelectorAll("dialog")) {
            // A click on the dialog itself landed next to its content, on the top bar.
            dialog.addEventListener("click", (event) => {
                if (event.target === dialog) {
                    this.putBack();
                }
            });
        }

        for (const button of this.clueButtons) {
            button.addEventListener("click", () => this.toggleClue(button.dataset.clue));
        }

        document.getElementById("laptop").addEventListener("click", () => this.openLaptop());

        this.showClues();
        this.showNextStep();

        // The briefing only opens by itself the first time.
        if (this.seen.size === 0) {
            this.pickUp("briefing");
        }
    }

    pickUp(name) {
        this.putBack();

        const dialog = document.getElementById(name);
        dialog.showModal();
        dialog.scrollTop = 0;

        if (name in FIRST_LOOK) {
            this.say(FIRST_LOOK[name]);
            this.seen.add(name);
            this.save();
            this.showNextStep();
        }
    }

    putBack() {
        document.querySelector("dialog[open]")?.close();
    }

    toggleClue(name) {
        if (this.circled.has(name)) {
            this.circled.delete(name);
            this.say("Rubbed out.");
        } else {
            const isFirst = this.circled.size === 0;
            this.circled.add(name);
            this.say(isFirst ? `${CLUES[name]} I’ll keep everything you circle.` : CLUES[name]);
        }

        this.save();
        this.showClues();
    }

    showClues() {
        for (const button of this.clueButtons) {
            const isCircled = this.circled.has(button.dataset.clue);
            button.classList.toggle("clue--circled", isCircled);
            button.setAttribute("aria-pressed", isCircled);
        }
    }

    /* Alice's line in the close-up that is open. */
    say(text) {
        document.querySelector("dialog[open] [data-alice]").textContent = text;
    }

    /* Alice's note on the table. */
    showNextStep() {
        const total = Object.keys(FIRST_LOOK).length;
        const isDone = this.seen.size === total;

        if (isDone) {
            this.setNote("Now open the laptop", "You have a place, a time and four names. Let’s see what people posted.");
        } else if (this.seen.size > 0) {
            this.setNote("Keep going", `You’ve looked at ${this.seen.size} of ${total} things. Click the next one.`);
        }

        this.alice.classList.toggle("alice--points-down", isDone);
        this.receiptButton.classList.toggle("object--next", this.seen.size === 0);
    }

    setNote(title, text) {
        this.aliceTitle.textContent = title;
        this.aliceText.textContent = text;
    }

    /* Burrow isn't built yet, so for now Alice just says so. */
    openLaptop() {
        this.setNote("The laptop isn’t ready yet", "It’s coming next. Everything you circled will still be here.");
    }

    load() {
        const empty = { seen: [], circled: [] };

        try {
            const saved = JSON.parse(localStorage.getItem(CaseTable.STORAGE_KEY)) ?? empty;

            // Skips names that aren't in the lists above any more.
            return {
                seen: saved.seen.filter((name) => name in FIRST_LOOK),
                circled: saved.circled.filter((name) => name in CLUES),
            };
        } catch {
            return empty;
        }
    }

    save() {
        const progress = { seen: [...this.seen], circled: [...this.circled] };
        localStorage.setItem(CaseTable.STORAGE_KEY, JSON.stringify(progress));
    }
}

new CaseTable().start();



