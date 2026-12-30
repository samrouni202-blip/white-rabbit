
// The full collection, plus the close-up of a single card.
class CardWall {
    constructor(app) {
        this.app = app;
        this.element = document.querySelector('[data-overlay="wall"]');
        this.grid = this.element.querySelector(".wall");
        this.closeButton = this.element.querySelector(".wall__close");
        this.viewer = document.querySelector('[data-overlay="viewer"]');
        this.swapButton = this.viewer.querySelector(".viewer__swap");
        this.viewedCard = null;
        this.wallOpener = null;
        this.viewOpener = null;
    }

    start() {
        this.closeButton.addEventListener("click", () => this.close());
        this.viewer.querySelector(".viewer__close").addEventListener("click", () => this.closeView());
        this.swapButton.addEventListener("click", () => this.swap());
        this.grid.addEventListener("click", (event) => {
            const button = event.target.closest(".wall-card");
            if (button) {
                this.view(GameData.CARDS[Number(button.dataset.id)]);
            }
        });
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                this.closeTop();
            }
        });
    }

    open() {
        this.wallOpener = document.activeElement;
        this.element.hidden = false;
        this.render();
        this.closeButton.focus();
    }

    close() {
        this.element.hidden = true;
        this.wallOpener?.focus({ preventScroll: true });
    }

    view(card) {
        this.viewedCard = card;
        this.viewOpener = document.activeElement;
        this.viewer.hidden = false;
        this.renderView();
        this.viewer.querySelector(".viewer__close").focus();
    }

    closeView() {
        this.viewer.hidden = true;

        // A swap redraws the wall, so the button we came from may be gone
        const target = this.viewOpener?.isConnected ? this.viewOpener : this.closeButton;
        target.focus({ preventScroll: true });
    }

    // Escape closes the card first, then the wall
    closeTop() {
        if (!this.viewer.hidden) {
            this.closeView();
        } else if (!this.element.hidden) {
            this.close();
        }
    }

    swap() {
        if (!this.app.player.swapFor(this.viewedCard)) {
            return;
        }
        this.app.packs.say("You traded my best work for that?");
        this.app.render();
        this.render();
        this.renderView();
        this.viewer.querySelector(".viewer__close").focus();
    }

    render() {
        const { player } = this.app;
        this.element.querySelector(".wall__count").textContent = `${player.knownCount} of ${GameData.CARDS.length}`;
        this.element.querySelector(".wall__extras").textContent = `${player.extras} extras`;
        this.grid.innerHTML = GameData.MODULES.map((name, index) => this.columnHtml(name, index)).join("");
    }

    columnHtml(name, index) {
        const cards = GameData.CARDS.filter((card) => card.module === index);
        return `
            <section class="wall__column">
                <h2>${name}</h2>
                <div class="wall__cards">${cards.map((card) => this.tileHtml(card)).join("")}</div>
            </section>`;
    }

    tileHtml(card) {
        const { player } = this.app;
        const rarity = GameData.RARITIES[card.rarity].name;

        if (!player.knows(card)) {
            return `
                <button type="button" class="wall-card wall-card--missing" data-id="${card.id}" aria-label="Missing ${rarity} card">
                    <span class="wall-card__mark">?</span>
                    <span>${rarity}</span>
                </button>`;
        }

        return `
            <button type="button" class="wall-card wall-card--${card.rarity}" data-id="${card.id}" aria-label="${card.name}, ${rarity}">
                ${this.countHtml(card)}
                ${CardView.picture(card)}
                <span>${card.name}</span>
            </button>`;
    }

    countHtml(card) {
        const copies = this.app.player.copiesOf(card);
        if (this.app.player.isNewInPack(card)) {
            return '<span class="wall-card__count wall-card__count--new">New</span>';
        }
        return copies > 1 ? `<span class="wall-card__count">x${copies}</span>` : "";
    }

    renderView() {
        const { player } = this.app;
        const card = this.viewedCard;
        const isKnown = player.knows(card);
        const price = GameData.RARITIES[card.rarity].swapPrice;
        const canSwap = !isKnown && !player.isWaiting(card) && player.extras >= price;

        this.viewer.querySelector(".viewer__card").innerHTML = CardView.card(card, { isFaceDown: !isKnown });
        this.viewer.querySelector(".viewer__title").textContent = isKnown ? "How to catch it" : "You don't have this one";
        this.viewer.querySelector(".viewer__text").textContent = isKnown ? card.tip : this.missingText(card);
        this.viewer.querySelector(".viewer__note").textContent = isKnown ? this.copiesText(card) : this.swapText(price);
        this.swapButton.hidden = !canSwap;
        this.swapButton.textContent = `Swap ${price} extras`;
    }

    missingText(card) {
        const rarity = GameData.RARITIES[card.rarity].name.toLowerCase();
        const article = rarity === "epic" ? "an" : "a";
        return `It's ${article} ${rarity} card from ${GameData.MODULES[card.module]}.`;
    }

    copiesText(card) {
        const copies = this.app.player.copiesOf(card);
        return copies > 1 ? `You've pulled this ${copies} times.` : "";
    }

    swapText(price) {
        const { extras } = this.app.player;
        return extras >= price ? `You have ${extras} extras.` : `Swap ${price} extras for it. You have ${extras}.`;
    }
}



