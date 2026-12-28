/*
 * The folder for case 03, The Stolen Watch.
 * There's almost nothing in it: a question, a photo and the laptop.
 * Drawing the circles is in circling.js, and the laptop opening is in open-laptop.js.
 */
class WatchFolder {
    static STORAGE_KEY = "case03";

    constructor() {
        this.aliceTitle = document.getElementById("alice-title");
        this.photo = document.getElementById("watch-area");
        this.watch = document.querySelector("[data-clue]");

        const saved = this.load();
        this.isOpened = saved.opened;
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

        this.watch.addEventListener("click", () => this.toggleCircle(this.watch.dataset.clue));
        this.photo.addEventListener("mark", (event) => this.toggleCircle(event.detail));
        document.getElementById("laptop").addEventListener("click", () => openLaptop("case-03-laptop.html"));

        this.showCircles();

        if (this.circled.size > 0 || this.hasLaptopNotes()) {
            this.aliceTitle.textContent = "Your notes are still here";
        }

        // The question only opens by itself the first time.
        if (!this.isOpened) {
            this.isOpened = true;
            this.save();
            this.pickUp("question");
        }
    }

    pickUp(name) {
        this.putBack();

        const dialog = document.getElementById(name);
        dialog.showModal();
        dialog.scrollTop = 0;
    }

    putBack() {
        document.querySelector("dialog[open]")?.close();
    }

    toggleCircle(name) {
        if (this.circled.has(name)) {
            this.circled.delete(name);
        } else {
            this.circled.add(name);
        }

        this.save();
        this.showCircles();
    }

    showCircles() {
        const isCircled = this.circled.has(this.watch.dataset.clue);
        this.watch.classList.toggle("clue--circled", isCircled);
        this.watch.setAttribute("aria-pressed", isCircled);

        showMarks(this.photo, [...this.circled].filter(isMark), (mark) => this.makeMark(mark));
    }

    /* Something in the photo that isn't the watch. */
    makeMark(mark) {
        const button = document.createElement("button");
        button.className = "photo__spot clue clue--circled";
        button.append(this.watch.querySelector(".clue__ring").cloneNode(true));
        button.addEventListener("click", () => this.toggleCircle(mark));
        return button;
    }

    hasLaptopNotes() {
        try {
            return JSON.parse(localStorage.getItem("case03Laptop")).circled.length > 0;
        } catch {
            return false;
        }
    }

    load() {
        const empty = { opened: false, circled: [] };

        try {
            return { ...empty, ...JSON.parse(localStorage.getItem(WatchFolder.STORAGE_KEY)) };
        } catch {
            return empty;
        }
    }

    save() {
        const progress = { opened: this.isOpened, circled: [...this.circled] };
        localStorage.setItem(WatchFolder.STORAGE_KEY, JSON.stringify(progress));
    }
}

new WatchFolder().start();


