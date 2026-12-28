/*
 * The page you write your notes on, and the list of what you circled next to it.
 * It doesn't know which case it's in, so other cases can use it too.
 */
class Notes {
    constructor(onSave) {
        this.page = document.getElementById("notes-page");
        this.list = document.getElementById("circled-list");
        this.nothingYet = document.getElementById("nothing-circled");
        this.template = document.getElementById("circled-template");
        this.onSave = onSave;
    }

    start(savedPage) {
        if (savedPage) {
            this.page.innerHTML = savedPage;
        }

        document.execCommand("defaultParagraphSeparator", false, "p");
        this.page.addEventListener("input", () => this.save());

        // Only the words, not the fonts and colors from wherever they were copied.
        this.page.addEventListener("paste", (event) => {
            event.preventDefault();
            document.execCommand("insertText", false, event.clipboardData.getData("text/plain"));
        });

        for (const button of document.querySelectorAll("[data-format]")) {
            // Keeps the words you selected selected.
            button.addEventListener("mousedown", (event) => event.preventDefault());
            button.addEventListener("click", () => this.format(button.dataset.format, button.dataset.value));
        }
    }

    save() {
        this.onSave(this.page.innerHTML);
    }

    /* execCommand is old, but nothing else this simple keeps undo working. */
    format(command, value) {
        this.page.focus();

        const isHeading = document.queryCommandValue("formatBlock") === "h2";
        const turnsOff = command === "formatBlock" && isHeading;
        document.execCommand(command, false, turnsOff ? "p" : value);
        this.save();
    }

    /* Each clue is { text, source }. */
    showClues(clues) {
        const items = clues.map(({ text, source }) => {
            const item = this.template.content.cloneNode(true);
            item.querySelector(".circled-text").textContent = text;
            item.querySelector(".circled-source").textContent = source;
            item.querySelector("button").addEventListener("click", () => this.addQuote(text, source));
            return item;
        });

        this.list.replaceChildren(...items);
        this.nothingYet.hidden = clues.length > 0;
    }

    addQuote(text, source) {
        const quote = document.createElement("blockquote");
        const cite = document.createElement("cite");
        cite.textContent = source;
        quote.append(text, cite);

        // An empty line under the quote, so you can start typing straight away.
        const line = document.createElement("p");
        line.append(document.createElement("br"));

        const last = this.page.lastElementChild;
        if (last && !last.textContent.trim()) {
            last.remove();
        }

        this.page.append(quote, line);
        this.save();

        this.page.focus();
        window.getSelection().collapse(line, 0);
        line.scrollIntoView({ block: "nearest" });
    }
}



