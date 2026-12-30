
// Badges you can wear and ranks that unlock new backgrounds.
class BadgeScreen {
    constructor(app) {
        this.app = app;
        this.element = document.querySelector('[data-name="badges"]');
        this.grid = this.element.querySelector(".badges__grid");
        this.ranks = this.element.querySelector(".ranks");
        this.actionButton = this.element.querySelector(".badge-info__action");
        this.selected = app.player.badgeWorn;
    }

    start() {
        this.grid.addEventListener("click", (event) => {
            const item = event.target.closest(".badges__item");
            if (item) {
                this.select(Number(item.dataset.index));
            }
        });
        this.ranks.addEventListener("click", (event) => {
            const item = event.target.closest(".ranks__item");
            if (item) {
                this.useBackground(Number(item.dataset.index));
            }
        });
        this.actionButton.addEventListener("click", () => this.act());
        this.render();
    }

    select(index) {
        this.selected = index;
        this.render();
        this.grid.children[index].focus({ preventScroll: true });
    }

    useBackground(index) {
        if (index > this.app.player.rank) {
            return;
        }
        this.app.player.background = index;
        this.app.render();
        this.ranks.children[index].focus({ preventScroll: true });
    }

    // Wears the badge if it's earned, or takes you to the module that earns it
    act() {
        const { player } = this.app;
        if (player.hasBadge(this.selected)) {
            player.badgeWorn = this.selected;
            this.app.render();
        } else if (this.isInProgress(this.selected)) {
            this.app.show("home");
            this.app.desk.focusContinue();
        }
    }

    isInProgress(index) {
        return index < GameData.MODULES.length && this.app.player.moduleState(index) === "current";
    }

    stateText(index) {
        if (index === this.app.player.badgeWorn) {
            return "Wearing it";
        }
        if (this.app.player.hasBadge(index)) {
            return "Earned";
        }
        return this.isInProgress(index) ? "Working on it" : "Locked";
    }

    render() {
        this.element.querySelector(".badges__title").textContent = `Badges: ${this.app.player.badgeCount} of ${GameData.BADGES.length}`;
        this.grid.innerHTML = GameData.BADGES.map((badge, index) => this.badgeHtml(badge, index)).join("");
        this.renderInfo();
        this.renderRanks();
    }

    badgeHtml(badge, index) {
        const lockedClass = this.app.player.hasBadge(index) ? "" : "badge--locked";
        return `
            <button type="button" class="badges__item" data-index="${index}" aria-pressed="${index === this.selected}">
                <img class="badge ${lockedClass}" src="${CardView.badgeImage(index)}" alt="">
                <span>${badge.name}</span>
                <span class="badges__state">${this.stateText(index)}</span>
            </button>`;
    }

    renderInfo() {
        const index = this.selected;
        const badge = GameData.BADGES[index];
        const isEarned = this.app.player.hasBadge(index);
        const isWorn = index === this.app.player.badgeWorn;
        const picture = this.element.querySelector(".badge-info__picture");

        picture.src = CardView.badgeImage(index);
        picture.classList.toggle("badge--locked", !isEarned);
        this.element.querySelector(".badge-info__name").textContent = badge.name;
        this.element.querySelector(".badge-info__task").textContent = badge.task;
        this.element.querySelector(".badge-info__state").textContent = this.sourceText(index, isEarned);

        this.actionButton.textContent = this.actionText(index, isEarned, isWorn);
        this.actionButton.classList.toggle("button--main", !isWorn && (isEarned || this.isInProgress(index)));
        this.actionButton.classList.toggle("button--locked", !isEarned && !this.isInProgress(index));
    }

    sourceText(index, isEarned) {
        const total = GameData.MODULES.length;
        if (index === total) {
            return isEarned ? "You did it." : `You have ${this.app.player.badgeCount} of ${total}.`;
        }
        return `You ${isEarned ? "earned" : "earn"} this in ${GameData.MODULES[index]}.`;
    }

    actionText(index, isEarned, isWorn) {
        if (isWorn) {
            return "You're wearing it";
        }
        if (isEarned) {
            return "Wear it";
        }
        return this.isInProgress(index) ? "Go to the module" : "Locked";
    }

    renderRanks() {
        const { player } = this.app;
        this.element.querySelector(".ranks__title").textContent = `Rank: ${GameData.RANKS[player.rank].name}`;
        this.element.querySelector(".ranks__next").textContent = `${player.rankSummary}. Spending XP never lowers your rank.`;
        this.ranks.innerHTML = GameData.RANKS.map((rank, index) => this.rankHtml(rank, index)).join("");
    }

    rankHtml(rank, index) {
        const { player } = this.app;
        let modifier = "";
        if (index > player.rank) {
            modifier = "ranks__item--locked";
        } else if (index === player.rank) {
            modifier = "ranks__item--current";
        }

        return `
            <button type="button" class="ranks__item ${modifier}" data-index="${index}">
                <img class="medal" src="${CardView.rankImage(index)}" alt="">
                <span>${rank.name}</span>
                <span class="ranks__state">${this.rankText(rank, index)}</span>
            </button>`;
    }

    rankText(rank, index) {
        const color = rank.color.toLowerCase();
        if (index > this.app.player.rank) {
            return `${rank.xp.toLocaleString("en-US")} XP. Unlocks ${color}`;
        }
        return index === this.app.player.background ? `${rank.color} background on` : `Use ${color} background`;
    }
}



