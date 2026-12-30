
// How the player is doing in each open module.
class StatsScreen {
    static LESSONS = 3;
    static QUESTIONS = 10;

    // Sample results until real ones are saved
    static RESULTS = [
        { quizScore: 9, quizTries: 1, caught: 12, chances: 16 },
        { quizScore: 6, quizTries: 2, caught: 17, chances: 20 },
        { quizScore: 8, quizTries: 1, caught: 11, chances: 14 }
    ];

    constructor(app) {
        this.app = app;
        this.element = document.querySelector('[data-name="stats"]');
    }

    start() {
        this.render();
    }

    focusTitle() {
        this.element.querySelector(".stats-rank__name").focus({ preventScroll: true });
    }

    render() {
        this.renderRank();
        this.renderCaught();
        this.element.querySelector(".stats-modules__rows").innerHTML = StatsScreen.RESULTS
            .map((result, index) => this.moduleHtml(result, index))
            .join("");
    }

    renderRank() {
        const { player } = this.app;
        this.element.querySelector(".stats-rank .medal").src = CardView.rankImage(player.rank);
        this.element.querySelector(".stats-rank__fill").style.width = `${player.rankProgress}%`;
        this.setText(".stats-rank__name", GameData.RANKS[player.rank].name);
        this.setText(".stats-rank__next", player.rankSummary);
        this.setText(".stats-rank__earned", player.earnedXp);
        this.setText(".stats-rank__spendable", player.xp);
    }

    renderCaught() {
        const finished = StatsScreen.RESULTS.filter((result, index) => this.app.player.moduleState(index) === "done");
        const caught = finished.reduce((total, result) => total + result.caught, 0);
        const chances = finished.reduce((total, result) => total + result.chances, 0);
        const percent = chances === 0 ? 0 : Math.round((caught / chances) * 100);

        this.setText(".stats-caught__percent", `${percent}%`);
        this.setText(".stats-caught__total", `You caught SCRIPT ${caught} of the ${chances} times it was wrong.`);
        this.setText(".stats-caught__line", `${caught} times? I only remember two.`);
    }

    moduleHtml(result, index) {
        const { player } = this.app;
        const isDone = player.moduleState(index) === "done";
        const name = GameData.MODULES[index];
        const lessons = this.lessonsDone(index);
        const caughtPercent = isDone ? Math.round((result.caught / result.chances) * 100) : 0;
        const action = isDone ? "Play again" : "Open";

        return `
            <div class="stats-modules__row">
                <div class="stats-modules__header">
                    <h3>${index + 1}. ${name}</h3>
                    <a class="button" href="module-${index + 1}.html" aria-label="${action}: ${name}">${action}</a>
                </div>
                <div class="stats-modules__scores">
                    <div>
                        <span>Lessons</span>
                        ${this.dotsHtml(lessons, StatsScreen.LESSONS)}
                        <b>${lessons} of ${StatsScreen.LESSONS}</b>
                    </div>
                    <div>
                        <span>Quiz, first try</span>
                        ${this.dotsHtml(isDone ? result.quizScore : 0, StatsScreen.QUESTIONS)}
                        <b>${isDone ? this.quizText(result) : "Not yet"}</b>
                    </div>
                    <div>
                        <span>Caught SCRIPT</span>
                        <div class="meter" aria-hidden="true"><i style="width: ${caughtPercent}%"></i></div>
                        <b>${isDone ? `${result.caught} of ${result.chances} times` : "Not yet"}</b>
                    </div>
                </div>
            </div>`;
    }

    lessonsDone(index) {
        const state = this.app.player.moduleState(index);
        if (state === "done") {
            return StatsScreen.LESSONS;
        }
        return state === "current" ? Math.min(StatsScreen.LESSONS, this.app.player.stepsDone) : 0;
    }

    quizText(result) {
        const score = `${result.quizScore} of ${StatsScreen.QUESTIONS}`;
        return result.quizTries > 1 ? `${score}, passed on try ${result.quizTries}` : score;
    }

    dotsHtml(filled, total) {
        const dots = Array.from({ length: total }, (item, index) => `<i class="${index < filled ? "dots__dot--on" : ""}"></i>`);
        return `<div class="dots" aria-hidden="true">${dots.join("")}</div>`;
    }

    setText(selector, text) {
        this.element.querySelector(selector).textContent = text;
    }
}



