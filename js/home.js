
// Owns the player and every screen, and decides which one is showing.
class HomeApp {
    static TOAST_TIME = 1600;

    constructor() {
        this.page = document.querySelector(".page");
        this.tabs = document.querySelector(".toolbar__tabs");
        this.toast = document.querySelector(".toast");
        this.toastTimer = null;
        this.screen = "home";
        this.player = new Player();

        this.desk = new DeskScreen(this);
        this.packs = new PackScreen(this);
        this.secret = new SecretCard(this);
        this.wall = new CardWall(this);
        this.badges = new BadgeScreen(this);
        this.stats = new StatsScreen(this);
        this.reward = new RewardPopup(this);
    }

    start() {
        [this.packs, this.secret, this.wall, this.badges, this.stats, this.reward, this.desk].forEach((part) => part.start());
        this.page.addEventListener("click", (event) => this.navigate(event));
        this.render();
    }

    // Any button with data-screen or data-wall works, wherever it is on the page
    navigate(event) {
        const button = event.target.closest("[data-screen], [data-wall]");
        if (!button) {
            return;
        }
        if (button.dataset.screen) {
            this.show(button.dataset.screen);
        } else {
            this.wall.open();
        }
    }

    show(name) {
        this.screen = name;
        if (name === "home") {
            this.player.closePack();
        }
        if (name === "packs" && this.player.pack === null) {
            this.packs.say(PackScreen.LINES.welcome);
        }
        this.render();
        window.scrollTo(0, 0);
        if (name === "stats") {
            this.stats.focusTitle();
        }
    }

    get hasOpenOverlay() {
        return document.querySelector(".overlay:not([hidden])") !== null;
    }

    restart() {
        this.player = new Player();
        this.secret.reset();
        this.badges.selected = this.player.badgeWorn;
        this.show("home");
        this.desk.reset();
    }

    // Big wins get the full popup. A plain lesson only gets a toast.
    showResult(result) {
        if (result.badge !== null || result.rank !== null) {
            this.reward.open(result);
        } else {
            this.showToast(`+${result.xp} XP`);
        }
    }

    showToast(text) {
        this.toast.textContent = text;
        this.toast.hidden = false;
        window.clearTimeout(this.toastTimer);
        this.toastTimer = window.setTimeout(() => {
            this.toast.hidden = true;
        }, HomeApp.TOAST_TIME);
    }

    render() {
        this.renderHeader();
        this.renderBackground();
        [this.desk, this.packs, this.badges, this.stats].forEach((part) => part.render());
        this.page.querySelectorAll("[data-name]").forEach((screen) => {
            screen.hidden = screen.dataset.name !== this.screen;
        });
    }

    renderHeader() {
        const isHome = this.screen === "home";
        this.tabs.hidden = isHome;
        this.page.querySelector(".toolbar__logout").hidden = !isHome;
        this.page.querySelector(".toolbar__xp").textContent = `${this.player.xp} XP`;
        this.page.querySelector(".profile__badge").src = CardView.badgeImage(this.player.badgeWorn);
        this.tabs.querySelectorAll("[data-screen]").forEach((tab) => {
            tab.classList.toggle("button--current", tab.dataset.screen === this.screen);
        });
    }

    renderBackground() {
        GameData.RANKS.forEach((rank, index) => {
            this.page.classList.toggle(`page--rank-${index}`, index === this.player.background);
        });
    }
}

new HomeApp().start();



