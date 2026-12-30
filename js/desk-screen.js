
// The home screen: SCRIPT, the module folders and the shortcuts around them.
class DeskScreen {
    static STATE_TEXT = { done: "Done", current: "You are here", locked: "Locked", soon: "Coming soon" };

    // What SCRIPT says, by how many modules you've finished
    static LINES = [
        "I know the next word. It's probably banana.",
        "I checked my sources. I wrote them all myself.",
        "Ask me anything. I'll answer something else.",
        "I added 'moreover' to your essay. Nine times."
    ];

    constructor(app) {
        this.app = app;
        this.element = document.querySelector('[data-name="home"]');
        this.folders = this.element.querySelector(".folders");
        this.continueButton = this.element.querySelector(".computer__continue");
        this.line = null;
        this.openFolder = null;
        this.tour = new Tour(this);
    }

    start() {
        this.buildFolders();
        this.continueButton.addEventListener("click", () => this.continue());
        this.element.querySelector(".help-tile").addEventListener("click", () => this.tour.open());
        this.folders.addEventListener("click", (event) => {
            const folder = event.target.closest(".folder");
            if (folder) {
                this.toggleFolder(Number(folder.dataset.index));
            }
        });
        this.render();
        this.tour.start();
    }

    reset() {
        this.line = null;
        this.openFolder = null;
        this.render();
        this.tour.open();
    }

    continue() {
        if (this.app.player.isFinished) {
            this.app.restart();
            return;
        }
        const result = this.app.player.finishStep();
        this.line = this.lineAfter(result);
        this.app.render();
        this.app.showResult(result);
    }

    lineAfter(result) {
        if (this.app.player.isFinished) {
            return "That's every module so far. I'm out of tricks.";
        }
        if (result.badge !== null) {
            return `You unlocked ${GameData.MODULES[result.module + 1]}. I've never heard of it.`;
        }
        return "I skipped that lesson for you. Here's 20 XP.";
    }

    toggleFolder(index) {
        this.openFolder = this.openFolder === index ? null : index;
        this.renderFolders();
    }

    focusContinue() {
        this.continueButton.focus({ preventScroll: true });
    }

    render() {
        this.renderLine();
        this.renderContinue();
        this.renderFolders();
        this.renderTiles();
    }

    renderLine() {
        const usual = DeskScreen.LINES[this.app.player.moduleIndex];
        this.setText(".speech__line", this.tour.line || this.line || usual);
    }

    renderContinue() {
        const { isFinished, moduleIndex, stepsDone } = this.app.player;

        this.setText(".computer__action", isFinished ? "Restart demo" : "Continue");
        this.setText(".computer__module", isFinished ? "More modules coming soon" : GameData.MODULES[moduleIndex]);
        this.setText(".computer__status", isFinished ? "Every module so far is done" : `Module ${moduleIndex + 1}, ${stepsDone} of 4 steps done`);
        this.element.querySelectorAll(".computer__steps span").forEach((step, index) => {
            step.classList.toggle("computer__step--done", index < stepsDone);
        });
    }

    buildFolders() {
        const html = GameData.MODULES.map((name, index) => this.folderHtml(name, index)).join("");
        this.folders.insertAdjacentHTML("afterbegin", html);
    }

    folderHtml(name, index) {
        return `
            <button type="button" class="folder folder--${index + 1}" data-index="${index}">
                <svg viewBox="0 0 240 150" aria-hidden="true" shape-rendering="crispEdges">
                    <path class="folder__back" d="M3 3H92V20H237V147H3Z" stroke="#000" stroke-width="4.4"></path>
                    <g class="folder__paper">
                        <path d="M108 5H222V60H108Z" fill="#fff" stroke="#000" stroke-width="4.4"></path>
                        <path d="M120 13h72v5h-72zM120 23h90v5h-90z" fill="#0a1f8f"></path>
                    </g>
                    <path class="folder__front" d="M3 34H237V147H3Z" stroke="#000" stroke-width="4.4"></path>
                    <path class="folder__check" d="M166 56h8v15h-8zM174 64h8v15h-8zM182 72h8v15h-8zM190 64h8v15h-8zM198 56h8v15h-8zM206 48h8v15h-8z"></path>
                    <g class="folder__lock">
                        <path d="M182 62V46H206V62" fill="none" stroke="#000" stroke-width="6"></path>
                        <path d="M175 60H213V86H175Z" fill="#fff" stroke="#000" stroke-width="4.4"></path>
                        <path d="M190 67h8v12h-8z"></path>
                    </g>
                    <text x="20" y="84" font-size="50" font-weight="700">${index + 1}</text>
                </svg>
                <span class="folder__title" hidden>${name}</span>
            </button>`;
    }

    renderFolders() {
        const { player } = this.app;
        const hasOpen = this.openFolder !== null;
        const doneText = `${player.moduleIndex} of ${GameData.MODULES.length} done`;

        this.folders.querySelectorAll(".folder").forEach((folder, index) => {
            const state = player.moduleState(index);
            const isOpen = index === this.openFolder;

            folder.classList.toggle("folder--current", state === "current");
            folder.classList.toggle("folder--locked", state === "locked" || state === "soon");
            folder.setAttribute("aria-expanded", isOpen);
            folder.setAttribute("aria-label", `Module ${index + 1}, ${GameData.MODULES[index]}. ${DeskScreen.STATE_TEXT[state]}`);
            folder.querySelector(".folder__title").hidden = !isOpen;
            this.folders.classList.toggle(`folders--open-${index + 1}`, isOpen);
        });

        this.folders.classList.toggle("folders--named", hasOpen);
        this.folders.setAttribute("aria-label", `All modules: ${doneText}`);
        this.setText(".folders__done", doneText);
        if (hasOpen) {
            this.setText(".folders__name", GameData.MODULES[this.openFolder]);
            this.setText(".folders__state", DeskScreen.STATE_TEXT[player.moduleState(this.openFolder)]);
        }
    }

    renderTiles() {
        const { player } = this.app;
        const rankName = GameData.RANKS[player.rank].name;
        const cardCount = `${player.knownCount} of ${GameData.CARDS.length}`;
        const badgeCount = `${player.badgeCount} of ${GameData.BADGES.length}`;

        this.setText(".pack-tile__free", `${player.freePacks} free`);
        this.setText(".card-tile__count", cardCount);
        this.setText(".rank-tile__name", rankName);
        this.setText(".badge-tile__count", badgeCount);
        this.element.querySelector(".pack-tile__free").hidden = player.freePacks === 0;
        this.element.querySelector(".pack-tile__price").hidden = player.freePacks > 0;
        this.element.querySelector(".rank-tile .medal").src = CardView.rankImage(player.rank);
        this.element.querySelector(".badge-tile__grid").innerHTML = GameData.BADGES
            .map((badge, index) => `<img class="badge ${player.hasBadge(index) ? "" : "badge--locked"}" src="${CardView.badgeImage(index)}" alt="">`)
            .join("");

        this.setLabel(".pack-tile", `Open cards: ${player.freePacks > 0 ? `${player.freePacks} free` : "200 XP a pack"}`);
        this.setLabel(".card-tile", `My cards: ${cardCount}`);
        this.setLabel(".rank-tile", `Your rank: ${rankName}. ${player.rankSummary}`);
        this.setLabel(".badge-tile", `Badges: ${badgeCount}`);
    }

    setText(selector, text) {
        this.element.querySelector(selector).textContent = text;
    }

    setLabel(selector, text) {
        this.element.querySelector(selector).setAttribute("aria-label", text);
    }
}



