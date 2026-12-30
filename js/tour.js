
// The short "how this works" tour that runs the first time you land on home.
class Tour {
    static STEPS = [
        { tip: "Press Continue to do your next lesson or game.", line: "I offered to do it for you. They said no.", target: ".computer__screen" },
        { tip: "Click a folder to see which module it is.", line: "I sorted them by my favorite numbers.", target: ".folders" },
        { tip: "Finish modules for badges. Earn XP to rank up.", line: "I gave myself all eight badges.", target: ".badge-tile" },
        { tip: "Spend 200 XP to open a pack of 5 cards.", line: "Everything in there is true. I checked with me.", target: ".pack-tile" },
        { tip: "Your cards are kept here. There are 28 to find.", line: "I found 29.", target: ".card-tile" },
        { tip: "See how you're doing in My stats.", line: "I rated myself 10 out of 10.", target: ".stats-tile" }
    ];

    // Below this width the desk scrolls, so the tour has to follow along
    static SCROLLING_WIDTH = 1240;

    constructor(desk) {
        this.desk = desk;
        this.surface = desk.element.querySelector(".desk__surface");
        this.shade = desk.element.querySelector(".desk__shade");
        this.tip = desk.element.querySelector(".speech__tip");
        this.controls = desk.element.querySelector(".speech__controls");
        this.count = desk.element.querySelector(".speech__count");
        this.nextButton = desk.element.querySelector(".speech__next");
        this.skipButton = desk.element.querySelector(".speech__skip");
        this.stepIndex = null;
    }

    start() {
        this.nextButton.addEventListener("click", () => this.next());
        this.skipButton.addEventListener("click", () => this.close());
        this.open();
    }

    get isOpen() {
        return this.stepIndex !== null;
    }

    get line() {
        return this.isOpen ? Tour.STEPS[this.stepIndex].line : null;
    }

    open() {
        this.goTo(0);
        this.nextButton.focus({ preventScroll: true });
    }

    next() {
        const isLast = this.stepIndex === Tour.STEPS.length - 1;
        if (isLast) {
            this.close();
        } else {
            this.goTo(this.stepIndex + 1);
        }
    }

    close() {
        this.goTo(null);
        this.desk.focusContinue();
    }

    goTo(stepIndex) {
        this.stepIndex = stepIndex;
        this.render();
        this.desk.renderLine();
        this.scrollToTarget();
    }

    render() {
        const step = Tour.STEPS[this.stepIndex];
        const isLast = this.stepIndex === Tour.STEPS.length - 1;

        this.shade.hidden = !this.isOpen;
        this.tip.hidden = !this.isOpen;
        this.controls.hidden = !this.isOpen;
        this.surface.classList.toggle("desk__surface--tour", this.isOpen);
        Tour.STEPS.forEach((item, index) => {
            this.surface.classList.toggle(`desk__surface--tour-${index + 1}`, index === this.stepIndex);
        });

        if (this.isOpen) {
            this.tip.textContent = step.tip;
            this.count.textContent = `${this.stepIndex + 1} of ${Tour.STEPS.length}`;
            this.nextButton.textContent = isLast ? "Got it" : "Next";
        }
    }

    scrollToTarget() {
        if (window.innerWidth > Tour.SCROLLING_WIDTH) {
            return;
        }
        if (this.isOpen) {
            this.surface.querySelector(Tour.STEPS[this.stepIndex].target).scrollIntoView({ block: "center" });
        } else {
            window.scrollTo(0, 0);
        }
    }
}



