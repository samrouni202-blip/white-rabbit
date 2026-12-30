
// The sixth card. You only keep it if you spot the fact SCRIPT got wrong.
class SecretCard {
    static CARD = {
        module: 0,
        name: "The 14 of Hearts",
        rarity: "legendary",
        quote: "Packs have always had six.",
        rarityLabel: "Secret ★",
        number: "29/28"
    };

    static FACTS = ["A deck has 52 cards.", "A deck has 4 suits.", "Each suit has 14 cards."];
    static WRONG_FACT = 2;

    static TEXT = {
        asking: {
            title: "Wait, a sixth card?",
            text: "One of these facts is wrong. Tap it to keep the card."
        },
        caught: {
            title: "You caught it!",
            text: "Each suit has 13 cards, not 14. You checked, and that's the whole trick. The secret card is yours.",
            button: "Keep it",
            line: "Fine. There are 13. Don't tell anyone."
        },
        missed: {
            title: "It slipped away",
            text: "That one was true. The secret card will be back in another pack.",
            button: "OK",
            line: "Told you it was real."
        }
    };

    constructor(app) {
        this.app = app;
        this.element = document.querySelector('[data-overlay="secret"]');
        this.choices = this.element.querySelector(".secret__choices");
        this.doneButton = this.element.querySelector(".secret__done");
        this.isKept = false;
        this.result = "asking";
    }

    start() {
        this.element.querySelector(".secret__card").innerHTML = CardView.card(SecretCard.CARD);
        this.choices.innerHTML = SecretCard.FACTS
            .map((fact, index) => `<button type="button" class="viewer__choice" data-index="${index}">${fact}</button>`)
            .join("");

        this.choices.addEventListener("click", (event) => {
            const choice = event.target.closest(".viewer__choice");
            if (choice) {
                this.answer(Number(choice.dataset.index));
            }
        });
        this.doneButton.addEventListener("click", () => this.close());
    }

    reset() {
        this.isKept = false;
        this.element.hidden = true;
    }

    offer() {
        // The player may have left or opened something else during the delay
        const isStillThere = this.app.screen === "packs" && !this.app.hasOpenOverlay;
        if (this.isKept || !isStillThere) {
            return;
        }
        this.element.hidden = false;
        this.render("asking");
        this.choices.firstElementChild.focus();
    }

    answer(index) {
        this.render(index === SecretCard.WRONG_FACT ? "caught" : "missed");
        this.doneButton.focus();
    }

    close() {
        this.isKept = this.result === "caught";
        this.element.hidden = true;
        this.app.packs.say(SecretCard.TEXT[this.result].line);
        this.app.packs.againButton.focus({ preventScroll: true });
    }

    render(result) {
        const { title, text, button } = SecretCard.TEXT[result];
        this.result = result;
        this.element.querySelector(".secret__title").textContent = title;
        this.element.querySelector(".secret__text").textContent = text;
        this.choices.hidden = result !== "asking";
        this.doneButton.hidden = result === "asking";
        this.doneButton.textContent = button || "";
    }
}



