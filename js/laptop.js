/*
 * The laptop: Burrow, the made-up search engine.
 * What's on screen comes from the address (#search=, #site= or #page=),
 * so the browser's own back button works.
 */

// Words that don't help a search.
const SKIPPED_WORDS = ["the", "a", "an", "at", "of", "in", "on", "and", "who", "was", "is", "where", "what", "when", "did", "to"];

// The Gazette and Teapot have their own look. The other two share one.
const SITE_STYLES = {
    "The Wonderland Gazette": "page--gazette",
    "Teapot": "page--teapot",
};

class Burrow {
    constructor() {
        this.input = document.getElementById("search-input");
        this.aliceText = document.getElementById("alice-text");
        this.screens = {
            home: document.getElementById("home"),
            results: document.getElementById("results"),
            page: document.getElementById("page"),
        };
        this.lastResults = null;
    }

    start() {
        document.getElementById("search").addEventListener("submit", (event) => {
            event.preventDefault();
            this.search(this.input.value.trim());
        });

        window.addEventListener("hashchange", () => {
            this.show();
            this.focusHeading();
        });

        this.show();
    }

    search(text) {
        if (!text) {
            this.say("Type a name, a place or a time first.");
            return;
        }

        const link = this.linkTo("search", text);

        if (location.hash === link) {
            this.show();
        } else {
            location.hash = link;
        }
    }

    /* Reads the address and shows what it asks for. */
    show() {
        const address = new URLSearchParams(location.hash.slice(1));
        const text = address.get("search");
        const site = address.get("site");
        const id = address.get("page");

        if (Object.hasOwn(PAGES, id)) {
            this.showPage(PAGES[id]);
        } else if (text) {
            this.input.value = text;
            this.showResults(text, this.find(text));
        } else if (site) {
            this.input.value = "";
            this.showResults(site, Object.keys(PAGES).filter((key) => PAGES[key].site === site));
        } else {
            this.input.value = "";
            this.showScreen("home");
            this.say("Over to you. Try searching for something from the folder.");
        }
    }

    /* A page matches when every word you typed starts one of its words. */
    find(text) {
        const typed = text
            .toLowerCase()
            .normalize("NFD")
            .replace(/\p{M}/gu, "")
            .replace(/['’]s\b/g, "")
            .replace(/[.:]+(?=\s|$)/g, "")
            .split(/[^a-z0-9.:]+/)
            .filter((word) => word && !SKIPPED_WORDS.includes(word));

        if (typed.length === 0) {
            return [];
        }

        return Object.keys(PAGES).filter((id) => {
            const words = PAGES[id].words.split(" ");
            return typed.every((start) => words.some((word) => word.startsWith(start)));
        });
    }

    showResults(name, ids) {
        const template = document.getElementById("result-template");
        const items = ids.map((id) => {
            const page = PAGES[id];
            const item = template.content.cloneNode(true);
            item.querySelector(".result").href = this.linkTo("page", id);
            item.querySelector(".result__url").textContent = page.url;
            item.querySelector(".result__title").textContent = page.title;
            item.querySelector(".result__preview").textContent = page.preview ?? page.posts[0].text;
            return item;
        });

        document.getElementById("results-count").textContent = `${ids.length} ${ids.length === 1 ? "result" : "results"} for ${name}`;
        document.getElementById("results-list").replaceChildren(...items);

        this.lastResults = location.hash;
        this.showScreen("results");
        this.say(ids.length > 0 ? "Open one and see what they posted." : "Nothing there. Try a name, a place or a time.");
    }

    showPage(page) {
        const template = document.getElementById("post-template");
        const posts = page.posts.map((post) => {
            const item = template.content.cloneNode(true);
            const when = item.querySelector(".post__when");
            when.textContent = post.when;
            when.hidden = !post.when;
            item.querySelector(".post__text").textContent = post.text;
            return item;
        });

        document.getElementById("page-back").href = this.lastResults ?? this.linkTo("site", page.site);
        document.getElementById("page-site").textContent = page.site;
        document.getElementById("page-title").textContent = page.title;
        document.getElementById("page-about").textContent = page.about;
        document.getElementById("page-photo").hidden = !page.hasPhoto;
        document.getElementById("page-posts").replaceChildren(...posts);

        this.screens.page.className = `page ${SITE_STYLES[page.site] ?? ""}`;
        this.showScreen("page");
        this.say(page.hasPhoto ? "Look at the whole photo, not just the caption." : "Does anybody else say the same thing?");
    }

    showScreen(name) {
        for (const [key, screen] of Object.entries(this.screens)) {
            screen.hidden = key !== name;
        }

        window.scrollTo(0, 0);
    }

    /* The link you clicked is gone now, so keyboards and screen readers start from the new heading. */
    focusHeading() {
        document.querySelector(".screen > :not([hidden]) h2").focus();
        window.scrollTo(0, 0);
    }

    say(text) {
        this.aliceText.textContent = text;
    }

    linkTo(kind, value) {
        return `#${new URLSearchParams({ [kind]: value })}`;
    }
}

new Burrow().start();