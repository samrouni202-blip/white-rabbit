/*
 * The council's four street cameras.
 * Each one took a picture every ten minutes on Friday 5 May, from 18:00 to 23:50.
 * That makes 36 pictures per camera, numbered 0 to 35. The drawings are in case-03-laptop.html.
 */

const CAMERA_NAMES = {
    1: "Lantern Row",
    2: "Mill Street",
    3: "The bridge",
    4: "Garden Lane",
};

// Who walked past. The streets are empty in every other picture.
const SIGHTINGS = {
    "1-1": { figure: "hare", x: 66, y: 80, scale: 0.9 },
    "1-21": { figure: "tall-hat", x: 24, y: 78, scale: 0.62 },
    "1-23": { figure: "tall-hat-close", x: 132, y: 87, scale: 1.12 },
    "1-27": { figure: "cat", x: 40, y: 80, scale: 0.8 },
    "2-9": { figure: "umbrella", x: 120, y: 82, scale: 0.9 },
    "2-21": { figure: "cat", x: 84, y: 82, scale: 0.8 },
    "2-24": { figure: "tall-hat", x: 122, y: 84, scale: 0.95 },
    "3-10": { figure: "hatter", x: 88, y: 58, scale: 0.95 },
    "3-16": { figure: "umbrella", x: 40, y: 58, scale: 0.8 },
    "3-25": { figure: "tall-hat", x: 112, y: 58, scale: 0.8 },
    "4-5": { figure: "cat", x: 30, y: 82, scale: 0.8 },
    "4-12": { figure: "umbrella", x: 140, y: 82, scale: 0.85 },
    "4-26": { figure: "cook-with-hat", x: 122, y: 86, scale: 1.12 },
};

const LAST_PICTURE = 35;
const SUNSET = 12;
const BREAK_IN = 22;

class TownCameras {
    constructor(onChange) {
        this.element = document.getElementById("cameras");
        this.picture = document.getElementById("camera-picture");
        this.slider = document.getElementById("camera-time");
        this.label = document.getElementById("camera-label");
        this.street = document.getElementById("camera-street");
        this.figure = document.getElementById("camera-figure");
        this.door = document.getElementById("camera-door");
        this.daylight = document.getElementById("camera-daylight");
        this.cameraButtons = this.element.querySelectorAll("[data-camera]");
        this.onChange = onChange;

        this.camera = 1;
        this.time = 0;
    }

    start() {
        for (const button of this.cameraButtons) {
            button.addEventListener("click", () => this.show(Number(button.dataset.camera), this.time));
        }

        for (const button of this.element.querySelectorAll("[data-step]")) {
            button.addEventListener("click", () => this.show(this.camera, this.time + Number(button.dataset.step)));
        }

        this.slider.addEventListener("input", () => this.show(this.camera, Number(this.slider.value)));

        // Otherwise circling.js thinks dragging the slider is drawing a circle.
        this.element.querySelector(".cameras__controls").addEventListener("pointerdown", (event) => {
            event.stopPropagation();
        });

        this.show(this.camera, this.time);
    }

    /* Names the picture on screen the same way as SIGHTINGS and SPOTS. */
    get id() {
        return `${this.camera}-${this.time}`;
    }

    show(camera, time) {
        this.camera = camera;
        this.time = Math.max(0, Math.min(LAST_PICTURE, time));

        this.drawStreet();
        this.drawFigure(SIGHTINGS[this.id]);
        this.showControls();
        this.onChange();
    }

    drawStreet() {
        this.street.setAttribute("href", `#camera-${this.camera}`);
        this.setVisible(this.daylight, this.time < SUNSET);
        this.setVisible(this.door, this.camera === 1 && this.time >= BREAK_IN);
    }

    drawFigure(sighting) {
        this.setVisible(this.figure, Boolean(sighting));

        if (sighting) {
            const { figure, x, y, scale } = sighting;
            this.figure.setAttribute("href", `#${figure}`);
            this.figure.setAttribute("transform", `translate(${x} ${y}) scale(${scale})`);
        }
    }

    showControls() {
        const clock = TownCameras.clock(this.time);

        for (const button of this.cameraButtons) {
            button.setAttribute("aria-current", Number(button.dataset.camera) === this.camera);
        }

        this.slider.value = this.time;
        this.slider.setAttribute("aria-valuetext", clock);
        this.label.textContent = `CAM ${this.camera} ${clock}`;
        this.picture.setAttribute("aria-label", `${CAMERA_NAMES[this.camera]} at ${clock}`);
    }

    /* The hidden attribute doesn't work inside an SVG. */
    setVisible(shape, isVisible) {
        shape.setAttribute("display", isVisible ? "inline" : "none");
    }

    static clock(time) {
        const hours = 18 + Math.floor(time / 6);
        const minutes = (time % 6) * 10;
        return `${hours}:${String(minutes).padStart(2, "0")}`;
    }

    static isPicture(id) {
        return /^[1-4]-\d+$/.test(id);
    }

    /* Where a picture came from, for the notes. */
    static describe(id) {
        const [camera, time] = id.split("-").map(Number);
        return `Town Cameras, ${CAMERA_NAMES[camera]}, 5 May, ${TownCameras.clock(time)}`;
    }
}
