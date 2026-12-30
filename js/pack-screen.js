
// Ripping open a pack and flipping the five cards inside.
class PackScreen {
    static RIP_TIME = 430;
    static RIP_DISTANCE = 200;
    static SECRET_DELAY = 1300;
    static PACKS_BEFORE_SECRET = 2;

    static LINES = {
        welcome: "Everything in my packs is true. I checked with me.",
        opened: "There are 6 cards in there. I counted.",
        again: "Another one? They're all true too.",
        broke: "You're out of XP. Go catch me being wrong and come back.",
        repeat: "I said it twice, so it's true."
    };

    static RARITY_LINES = {
        common: "A classic. I have thousands.",
        rare: "Careful. That one's almost accurate.",
        epic: "I'd like that one back.",
        legendary: "Who gave you that?"
    };

    constructor(app) {
        this.app = app;
        this.element = document.querySelector('[data-name="packs"]');
        this.packButton = this.element.querySelector(".pack-button");
        this.cardRow = this.element.querySelector(".packs__cards");
        this.againButton = this.element.querySelector(".packs__again");
        this.isRipping = false;
        this.dragStart = null;
    }

    start() {
        this.packButton.addEventListener("click", () => this.rip());
        this.element.querySelector(".packs__rip").addEventListener("click", () => this.rip());
        this.element.querySelector(".packs__flip-all").addEventListener("click", () => this.flipAll());
        this.element.querySelector(".packs__close").addEventListener("click", () => this.close());
        this.againButton.addEventListener("click", () => this.openAnother());
        this.cardRow.addEventListener("click", (event) => {
            const card = event.target.closest(".card");
            if (card) {
                this.pressCard(Number(card.dataset.index));
            }
        });

        // Dragging across the pack tears it a bit at a time
        this.packButton.addEventListener("pointerdown", (event) => this.startDrag(event));
        window.addEventListener("pointermove", (event) => this.drag(event));
        window.addEventListener("pointerup", () => this.endDrag());
        window.addEventListener("pointercancel", () => this.endDrag());

        this.say(PackScreen.LINES.welcome);
        this.render();
    }

    say(text) {
        this.element.querySelector(".script-says__line").textContent = text;
    }

    startDrag(event) {
        if (this.app.player.canOpenPack && !this.isRipping) {
            this.dragStart = event.clientX;
        }
    }

    drag(event) {
        if (this.dragStart === null) {
            return;
        }
        const amount = Math.min(1, Math.max(0, (event.clientX - this.dragStart) / PackScreen.RIP_DISTANCE));
        this.setTear(amount);
        if (amount === 1) {
            this.dragStart = null;
            this.rip();
        }
    }

    endDrag() {
        this.dragStart = null;
        if (!this.isRipping) {
            this.setTear(0);
        }
    }

    setTear(amount) {
        this.packButton.style.setProperty("--tear", amount);
    }

    rip() {
        if (this.isRipping) {
            return;
        }
        if (!this.app.player.canOpenPack) {
            this.say(PackScreen.LINES.broke);
            return;
        }

        const isCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        this.isRipping = true;
        this.packButton.classList.add("pack-button--tearing");
        window.setTimeout(() => this.showCards(), isCalm ? 0 : PackScreen.RIP_TIME);
    }

    showCards() {
        this.isRipping = false;
        this.packButton.classList.remove("pack-button--tearing");
        this.setTear(0);
        this.app.player.openPack();
        this.say(PackScreen.LINES.opened);
        this.app.render();
        this.renderCards();
        this.cardRow.firstElementChild.focus({ preventScroll: true });
    }

    pressCard(index) {
        const { cards, flipped } = this.app.player.pack;
        if (flipped.has(index)) {
            this.app.wall.view(cards[index].card);
            return;
        }
        this.flip(index);
        this.afterFlip(index);

        const nextCard = this.cardRow.querySelector(".card--face-down") || this.againButton;
        nextCard.focus({ preventScroll: true });
    }

    flipAll() {
        const { cards, flipped } = this.app.player.pack;
        cards.forEach((item, index) => {
            if (!flipped.has(index)) {
                this.flip(index);
            }
        });
        this.afterFlip(cards.length - 1);
        this.againButton.focus({ preventScroll: true });
    }

    flip(index) {
        this.app.player.pack.flipped.add(index);
        this.cardRow.children[index].outerHTML = this.cardHtml(index, true);
    }

    afterFlip(index) {
        const { player } = this.app;
        this.say(this.lineFor(index));
        this.app.render();

        // The secret card waits until you've seen how a normal pack works
        if (player.isPackFlipped && player.packsOpened >= PackScreen.PACKS_BEFORE_SECRET) {
            window.setTimeout(() => this.app.secret.offer(), PackScreen.SECRET_DELAY);
        }
    }

    lineFor(index) {
        const { player } = this.app;
        const { card, isNew } = player.pack.cards[index];
        const finishedSet = player.isPackFlipped ? player.newlyFinishedSet : undefined;

        if (finishedSet !== undefined) {
            return `You finished ${GameData.MODULES[finishedSet]}. Now I have to wear a hat.`;
        }
        return isNew ? PackScreen.RARITY_LINES[card.rarity] : PackScreen.LINES.repeat;
    }

    openAnother() {
        if (!this.app.player.canOpenPack) {
            this.say(PackScreen.LINES.broke);
            return;
        }
        this.app.player.closePack();
        this.say(PackScreen.LINES.again);
        this.app.render();
        this.packButton.focus({ preventScroll: true });
    }

    close() {
        this.app.show("home");
        this.app.desk.focusContinue();
    }

    cardHtml(index, isFlipping = false) {
        const { cards, flipped } = this.app.player.pack;
        const { card, isNew } = cards[index];
        const isFaceDown = !flipped.has(index);
        const tag = isNew ? "New" : "Extra";
        return CardView.card(card, { index, isFaceDown, isFlipping, tag: isFaceDown ? "" : tag });
    }

    renderCards() {
        this.cardRow.innerHTML = this.app.player.pack.cards.map((item, index) => this.cardHtml(index)).join("");
    }

    render() {
        const { player } = this.app;
        const isOpen = player.pack !== null;
        const canOpen = player.canOpenPack;

        this.element.querySelector(".packs__sealed").hidden = isOpen;
        this.element.querySelector(".odds").hidden = isOpen;
        this.element.querySelector(".packs__rip").hidden = isOpen || !canOpen;
        this.element.querySelector(".packs__earn").hidden = isOpen || canOpen;
        this.element.querySelector(".packs__close").hidden = !isOpen;
        this.element.querySelector(".packs__flip-all").hidden = !isOpen || player.isPackFlipped;
        this.element.querySelector(".script-says__hat").hidden = !player.hasVisibleSet;
        this.cardRow.hidden = !isOpen;

        this.againButton.hidden = !player.isPackFlipped;
        this.againButton.textContent = this.againText();
        this.againButton.classList.toggle("button--main", canOpen);
        this.againButton.classList.toggle("button--locked", !canOpen);

        this.element.querySelector(".packs__price").textContent = this.priceText();
        this.packButton.classList.toggle("pack-button--locked", !canOpen);
        this.packButton.setAttribute("aria-label", `Rip open a pack. ${this.priceText()}`);
    }

    priceText() {
        const { freePacks, canOpenPack } = this.app.player;
        if (freePacks > 0) {
            return `${freePacks} free ${freePacks === 1 ? "pack" : "packs"} waiting`;
        }
        return canOpenPack ? `${Player.PACK_PRICE} XP` : `You need ${Player.PACK_PRICE} XP`;
    }

    againText() {
        const { freePacks, canOpenPack, xp } = this.app.player;
        if (freePacks > 0) {
            return "Rip another free pack";
        }
        return canOpenPack ? `Rip another, ${Player.PACK_PRICE} XP` : `You need ${Player.PACK_PRICE - xp} more XP`;
    }
}



