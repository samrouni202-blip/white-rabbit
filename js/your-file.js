/*
 * The folder about you, after the third case: the clue report, how someone could find you and the checklist.
 * Which page is open comes from the address (#report, #finding or #checklist), so the back button works.
 */
class YourFile {
    static STORAGE_KEY = "yourFile";
    static CASES = 3;

    static ALICE_SAYS = {
        report: "You left all of this behind in three cases. Imagine what’s out there from three years.",
        finding: "I’m not trying to scare you. It’s easier to fix once you know how it’s done.",
        checklist: "Most of these only take a minute.",
    };

    constructor() {
        this.report = new ClueReport();
        this.saved = this.load();

        this.tabs = [...document.querySelectorAll(".file__tab")];
        this.clues = document.getElementById("clues");
        this.stats = document.getElementById("stats");
        this.together = document.getElementById("put-together");
        this.aliceText = document.getElementById("alice-text");
        this.checklist = document.getElementById("things-to-do");
    }

    start() {
        document.getElementById("detective-name").textContent = localStorage.getItem("detectiveName") || "Detective";

        this.showStats();
        this.showClues();
        this.setUpChecklist();
        this.showPage();

        window.addEventListener("hashchange", () => {
            this.showPage();
            this.focusTitle();
        });

        document.getElementById("close-file").addEventListener("click", () => {
            this.saved.closed = true;
            this.save();
        });
    }


    /* ---------- Pages ---------- */

    get pageName() {
        const name = location.hash.slice(1);
        return Object.hasOwn(YourFile.ALICE_SAYS, name) ? name : "report";
    }

    showPage() {
        for (const name of Object.keys(YourFile.ALICE_SAYS)) {
            document.getElementById(`${name}-page`).hidden = name !== this.pageName;
        }

        for (const tab of this.tabs) {
            if (tab.hash === `#${this.pageName}`) {
                tab.setAttribute("aria-current", "page");
            } else {
                tab.removeAttribute("aria-current");
            }
        }

        this.aliceText.textContent = YourFile.ALICE_SAYS[this.pageName];
    }

    /* The link you clicked may be gone now, so keyboards and screen readers start from the new title. */
    focusTitle() {
        document.querySelector(".sheet:not([hidden]) .sheet__title").focus({ preventScroll: true });
        window.scrollTo(0, 0);
    }


    /* ---------- Clue report ---------- */

    showStats() {
        const template = document.getElementById("stat-template");

        this.stats.replaceChildren(...this.report.getStats().map(([name, value]) => {
            const stat = template.content.cloneNode(true);
            stat.querySelector("dt").textContent = name;
            stat.querySelector("dd").textContent = value;
            return stat;
        }));
    }

    showClues() {
        const template = document.getElementById("clue-template");

        for (const clue of this.report.getRows()) {
            const row = template.content.firstElementChild.cloneNode(true);
            row.querySelector(".clues__heading").textContent = clue.heading;
            row.querySelector(".clues__fact").textContent = clue.fact;
            row.querySelector(".clues__button").addEventListener("click", () => this.toggleBlackout(row, clue));

            this.showClue(row, clue);
            this.clues.append(row);
        }

        this.showTogether();
    }

    showClue(row, clue) {
        const isHidden = this.saved.blackedOut.includes(clue.id);
        const button = row.querySelector(".clues__button");

        row.querySelector(".clues__fact").hidden = isHidden;
        row.querySelector(".clues__bar").hidden = !isHidden;
        row.querySelector(".clues__label").textContent = isHidden ? "Without it" : "A stranger could guess";
        row.querySelector(".clues__text").textContent = isHidden ? "Nothing to go on." : clue.guess;

        button.textContent = isHidden ? "Undo" : "Black it out";
        button.setAttribute("aria-label", `${isHidden ? "Undo" : "Black out"}: ${clue.heading}`);
    }

    toggleBlackout(row, clue) {
        const { blackedOut } = this.saved;

        if (blackedOut.includes(clue.id)) {
            this.saved.blackedOut = blackedOut.filter((id) => id !== clue.id);
        } else {
            blackedOut.push(clue.id);
        }

        this.save();
        this.showClue(row, clue);
        this.showTogether();
    }

    showTogether() {
        this.together.textContent = this.report.putTogether(this.saved.blackedOut);
    }


    /* ---------- Checklist ---------- */

    setUpChecklist() {
        for (const box of this.checklist.querySelectorAll("input")) {
            box.checked = this.saved.checked.includes(box.value);
        }

        this.checklist.addEventListener("change", () => {
            this.saved.checked = [...this.checklist.querySelectorAll("input:checked")].map((box) => box.value);
            this.save();
        });
    }


    /* ---------- Saving ---------- */

    /* desk.js reads "closed" to put the stamp on the folder. */
    load() {
        const empty = { blackedOut: [], checked: [], closed: false };

        try {
            return { ...empty, ...JSON.parse(localStorage.getItem(YourFile.STORAGE_KEY)) };
        } catch {
            return empty;
        }
    }

    save() {
        localStorage.setItem(YourFile.STORAGE_KEY, JSON.stringify(this.saved));
    }

    /* There's nothing to report until every case is solved. */
    static isReady() {
        return Number(localStorage.getItem("solvedCases")) >= YourFile.CASES;
    }
}

if (YourFile.isReady()) {
    new YourFile().start();
} else {
    location.replace("desk.html");
}
