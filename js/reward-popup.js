
// The full-screen "look what you got" moment for a new badge or rank.
class RewardPopup {
    constructor(app) {
        this.app = app;
        this.element = document.querySelector('[data-overlay="reward"]');
        this.packButton = this.element.querySelector(".reward__open-pack");
        this.doneButton = this.element.querySelector(".reward__done");
        this.result = null;
    }

    start() {
        this.doneButton.addEventListener("click", () => this.keepGoing());
        this.packButton.addEventListener("click", () => this.openPack());
    }

    open(result) {
        this.result = result;
        this.render();
        this.element.hidden = false;
        (this.isRankUp ? this.packButton : this.doneButton).focus();
    }

    get isRankUp() {
        return this.result.rank !== null;
    }

    keepGoing() {
        this.collect();
        this.app.desk.focusContinue();
    }

    openPack() {
        this.collect();
        this.app.show("packs");
        this.app.packs.say("You earned this one. I packed it myself.");
        this.app.packs.packButton.focus({ preventScroll: true });
    }

    // New things go on right away, so earning them changes something you can see
    collect() {
        const { player } = this.app;
        if (this.isRankUp) {
            player.background = this.result.rank;
        }
        if (this.result.badge !== null) {
            player.badgeWorn = this.result.badge;
        }
        this.element.hidden = true;
        this.app.render();
    }

    render() {
        const { module, badge, rank } = this.result;
        const reason = badge === null ? "You finished the lesson" : `You finished ${GameData.MODULES[module]}`;
        const title = this.isRankUp ? `You ranked up to ${GameData.RANKS[rank].name}!` : "You got a new badge!";

        this.element.querySelector(".reward__reason").textContent = reason;
        this.element.querySelector(".reward__title").textContent = title;
        this.element.querySelector(".reward__ranks").hidden = !this.isRankUp;
        this.element.querySelector(".reward__list").innerHTML = this.itemsHtml();
        this.packButton.hidden = !this.isRankUp;
        this.doneButton.classList.toggle("button--main", !this.isRankUp);

        if (this.isRankUp) {
            this.element.querySelector(".reward__old-rank").src = CardView.rankImage(rank - 1);
            this.element.querySelector(".reward__new-rank").src = CardView.rankImage(rank);
        }
    }

    itemsHtml() {
        const { badge, rank, xp } = this.result;
        const items = [];

        if (badge !== null) {
            items.push(this.itemHtml(`<img class="badge" src="${CardView.badgeImage(badge)}" alt="">`, GameData.BADGES[badge].name, "New badge"));
        }
        if (this.isRankUp) {
            items.push(this.itemHtml(`<span class="reward__pack">${CardView.pack()}</span>`, "Free pack", "5 cards inside"));
        }
        items.push(this.itemHtml(`<span class="reward__xp">+${xp}</span>`, "XP", "You can spend it on packs"));
        if (this.isRankUp) {
            items.push(this.itemHtml(`<span class="swatch swatch--rank-${rank}"></span>`, `${GameData.RANKS[rank].color} background`, "It's on now"));
        }
        return items.join("");
    }

    itemHtml(picture, title, note) {
        return `<li>${picture}<b>${title}</b><span>${note}</span></li>`;
    }
}



