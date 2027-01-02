/*
 * The last page: your closed file, the credits and starting over.
 */
class Ending {
    /* Everything the game saves. Anything new that gets saved has to go in here too. */
    static SAVED_KEYS = [
        "case01",
        "case01Laptop",
        "case02",
        "case02Laptop",
        "case03",
        "case03Laptop",
        "solvedCases",
        "solvedCasesSeen",
        "deskGuided",
        "detectiveName",
        "footprints",
        "yourFile",
    ];

    constructor() {
        this.question = document.getElementById("question");
    }

    start() {
        document.getElementById("detective-name").textContent = localStorage.getItem("detectiveName") || "Detective";

        document.getElementById("start-over").addEventListener("click", () => {
            this.question.returnValue = "";
            this.question.showModal();
        });

        /* Pressing Escape closes it too, and that isn't a yes. */
        this.question.addEventListener("close", () => {
            if (this.question.returnValue === "yes") {
                this.startOver();
            }
        });
    }

    startOver() {
        for (const key of Ending.SAVED_KEYS) {
            localStorage.removeItem(key);
        }

        location.href = "loading.html";
    }
}

new Ending().start();
