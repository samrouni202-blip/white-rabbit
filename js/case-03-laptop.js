/*
 * The laptop in case 03: circling things, the notes and naming the thief.
 * Searching is in laptop.js. It has to load first, because it draws the pages that get circled here.
 * Nobody helps in this case, so nothing here says whether a clue is any good.
 */
class WatchCase {
    static STORAGE_KEY = "case03Laptop";
    static FOLDER_KEY = "case03";
    static CASE_NUMBER = 3;

    constructor() {
        this.screen = document.getElementById("screen");
        this.search = document.getElementById("search");
        this.searchInput = document.getElementById("search-input");
        this.page = document.getElementById("page");
        this.camerasBox = document.getElementById("cameras");
        this.kitchen = document.getElementById("kitchen");
        this.message = document.getElementById("message");

        this.notesBox = document.getElementById("notes");
        this.burrowTab = document.getElementById("burrow-tab");
        this.notesTab = document.getElementById("notes-tab");
        this.searchButton = document.getElementById("search-button");
        this.fileButton = document.getElementById("file-button");

        this.caseFile = document.getElementById("case-file");
        this.nameInput = document.getElementById("thief-name");
        this.verdict = document.getElementById("verdict");

        this.saved = this.load(WatchCase.STORAGE_KEY, { circled: [], notes: "", solved: false });
        this.folder = this.load(WatchCase.FOLDER_KEY, { circled: [] });

        this.notes = new Notes((html) => {
            this.saved.notes = html;
            this.save();
        });
        this.cameras = new TownCameras(() => this.showCameraSpots());
    }

    start() {
        this.addSpots(this.kitchen, "kitchen");
        this.kitchen.addEventListener("mark", (event) => this.toggle(`kitchen/${event.detail}`));
        this.cameras.picture.addEventListener("mark", (event) => this.toggle(`${this.cameras.id}/${event.detail}`));

        this.burrowTab.addEventListener("click", () => this.showTab("burrow"));
        this.notesTab.addEventListener("click", () => this.showTab("notes"));
        this.searchButton.addEventListener("click", () => this.showCaseFile(false));
        this.fileButton.addEventListener("click", () => this.showCaseFile(true));

        // laptop.js added its listeners first, so by now the new page is on the screen.
        this.search.addEventListener("submit", () => {
            if (!this.searchInput.value.trim()) {
                this.message.textContent = "Type a name, a place or a time first.";
            }
        });
        window.addEventListener("hashchange", () => {
            if (!this.saved.solved) {
                this.showTab("burrow");
                this.setUpPage();
                this.screen.scrollTop = 0;
            }
        });

        document.getElementById("accusation").addEventListener("submit", (event) => {
            event.preventDefault();
            this.nameThief(this.nameInput.value);
        });
        this.nameInput.addEventListener("input", () => {
            this.verdict.textContent = "";
        });
        document.getElementById("close-case").addEventListener("click", () => this.forget());

        this.notes.start(this.saved.notes);
        this.cameras.start();
        this.setUpPage();
        this.showNotes();

        if (this.saved.solved) {
            this.showSolved();
        }
    }


    /* ---------- Pages ---------- */

    /* Adds what laptop.js doesn't know about: posts you can circle, and the cameras. */
    setUpPage() {
        const id = new URLSearchParams(location.hash.slice(1)).get("page");
        const isCameras = id === "cameras";

        this.camerasBox.hidden = !isCameras;
        this.page.classList.toggle("page--cameras", isCameras);

        if (Object.hasOwn(PAGES, id)) {
            this.makePostsClickable(id);
        }

        this.showCircles();
        this.showMessage();
    }

    makePostsClickable(id) {
        const template = document.getElementById("post-button-template");

        document.querySelectorAll("#page-posts .post__text").forEach((text, index) => {
            const button = template.content.firstElementChild.cloneNode(true);
            const words = button.querySelector(".clue-words");

            // The ring goes round the words, not the whole row.
            words.textContent = text.textContent;
            words.append(this.makeRing());

            this.makeClue(button, `${id}/${index}`);
            text.replaceWith(button);
        });
    }

    showMessage() {
        const nothingFound = !document.getElementById("results").hidden
            && document.querySelectorAll("#results-list li").length === 0;

        if (nothingFound) {
            this.message.textContent = "Nothing there. Try a name, a place or a time.";
        } else if (!document.getElementById("home").hidden) {
            this.message.textContent = "Everything on here is public. Start anywhere.";
        } else {
            this.message.textContent = "";
        }
    }


    /* ---------- Circling ---------- */

    toggle(key) {
        const { circled } = this.saved;

        if (circled.includes(key)) {
            this.saved.circled = circled.filter((other) => other !== key);
        } else {
            circled.push(key);
        }

        this.verdict.textContent = "";
        this.save();
        this.showCircles();
        this.showNotes();
    }

    makeClue(button, key) {
        button.dataset.key = key;
        button.addEventListener("click", () => this.toggle(key));
    }

    makeRing() {
        return document.getElementById("ring-template").content.cloneNode(true);
    }

    /* Puts a button over everything in a picture that has a name. */
    addSpots(picture, pictureId) {
        const template = document.getElementById("spot-template");

        for (const [name, { text, box }] of Object.entries(SPOTS[pictureId] ?? {})) {
            const button = template.content.firstElementChild.cloneNode(true);
            const [left, top, width, height] = box;

            button.setAttribute("aria-label", text);
            button.style.setProperty("--left", `${left}%`);
            button.style.setProperty("--top", `${top}%`);
            button.style.setProperty("--width", `${width}%`);
            button.style.setProperty("--height", `${height}%`);
            button.append(this.makeRing());

            this.makeClue(button, `${pictureId}/${name}`);
            picture.append(button);
        }
    }

    /* Every camera picture has its own things to circle. */
    showCameraSpots() {
        this.cameras.picture.querySelectorAll(".photo-spot").forEach((button) => button.remove());
        this.addSpots(this.cameras.picture, this.cameras.id);
        this.showCircles();
    }

    showCircles() {
        for (const button of document.querySelectorAll("[data-key]")) {
            const isCircled = this.saved.circled.includes(button.dataset.key);
            button.classList.toggle("circled", isCircled);
            button.setAttribute("aria-pressed", isCircled);
        }

        this.showHandDrawn(this.kitchen, "kitchen");
        this.showHandDrawn(this.cameras.picture, this.cameras.id);
    }

    /* Circles round something that isn't one of the clues. */
    showHandDrawn(picture, pictureId) {
        const start = `${pictureId}/`;
        const marks = this.saved.circled
            .filter((key) => key.startsWith(start))
            .map((key) => key.slice(start.length))
            .filter(isMark);

        showMarks(picture, marks, (mark) => {
            const button = document.createElement("button");
            button.className = "photo-spot circled";
            button.append(this.makeRing());
            button.addEventListener("click", () => this.toggle(start + mark));
            return button;
        });
    }


    /* ---------- Notes ---------- */

    showNotes() {
        const clues = [
            ...this.folder.circled.map((name) => this.describeFolderClue(name)),
            ...this.saved.circled.map((key) => this.describeClue(key)),
        ];

        this.notes.showClues(clues);
        this.notesTab.textContent = clues.length > 0 ? `Notes, ${clues.length} circled` : "Notes";
    }

    describeFolderClue(name) {
        return {
            text: isMark(name) ? "Something in the photo" : "The watch",
            source: "The photo of the watch",
        };
    }

    describeClue(key) {
        const [place, name] = key.split("/");

        if (Object.hasOwn(PAGES, place)) {
            const page = PAGES[place];
            const post = page.posts[name];
            return {
                text: post.text,
                source: [page.title, page.site, post.when].filter(Boolean).join(", "),
            };
        }

        return {
            text: isMark(name) ? "Something in the photo" : SPOTS[place][name].text,
            source: TownCameras.isPicture(place) ? TownCameras.describe(place) : "Soup day, Lookinglass",
        };
    }


    /* ---------- Naming the thief ---------- */

    nameThief(typed) {
        const name = typed.toLowerCase().replace(/[^a-z ]/g, "").trim();

        if (!name) {
            this.verdict.textContent = "Type a name first.";
        } else if (ANSWER.name.test(name) && ANSWER.needs.every((proof) => this.hasProof(proof))) {
            this.solve();
        } else {
            // The same for a wrong name and for the right name without proof, so guessing doesn't help.
            this.verdict.textContent = "That doesn’t hold up yet. Whoever it is, circle what proves it.";
        }
    }

    hasProof(proof) {
        return this.saved.circled.some((key) => {
            const [place, name] = key.split("/");
            const spot = SPOTS[place]?.[name];
            return spot?.proves === proof || (proof === "cook" && PROOF_POSTS.includes(key));
        });
    }

    solve() {
        this.saved.solved = true;
        this.save();

        // desk.js uses this to close the folder.
        const solvedCases = Number(localStorage.getItem("solvedCases")) || 0;
        localStorage.setItem("solvedCases", Math.max(solvedCases, WatchCase.CASE_NUMBER));

        this.showSolved();
        document.getElementById("solved-title").focus();
    }

    showSolved() {
        this.showCaseFile(false);
        document.body.classList.add("is-solved");
        document.getElementById("solved").hidden = false;
        document.getElementById("blanks").removeAttribute("aria-label");
    }

    /* So "Play again" on the desk starts from the beginning. */
    forget() {
        localStorage.removeItem(WatchCase.STORAGE_KEY);
        localStorage.removeItem(WatchCase.FOLDER_KEY);
    }


    /* ---------- Switching between things ---------- */

    showTab(name) {
        const isNotes = name === "notes";

        this.search.hidden = isNotes;
        this.screen.hidden = isNotes;
        this.notesBox.hidden = !isNotes;
        this.burrowTab.setAttribute("aria-pressed", !isNotes);
        this.notesTab.setAttribute("aria-pressed", isNotes);

        if (isNotes) {
            this.message.textContent = "";
            window.scrollTo(0, 0);
        } else {
            this.showMessage();
        }
    }

    /* Only matters on small screens. Bigger ones always show both. */
    showCaseFile(isShown) {
        document.body.classList.toggle("showing-file", isShown);
        this.searchButton.setAttribute("aria-pressed", !isShown);
        this.fileButton.setAttribute("aria-pressed", isShown);
        window.scrollTo(0, 0);
    }


    /* ---------- Saving ---------- */

    load(key, empty) {
        try {
            return { ...empty, ...JSON.parse(localStorage.getItem(key)) };
        } catch {
            return empty;
        }
    }

    save() {
        localStorage.setItem(WatchCase.STORAGE_KEY, JSON.stringify(this.saved));
    }
}

new WatchCase().start();
