/*
 * What counts as proof in case 03, and what you can circle in the pictures.
 *
 * Everything you circle is saved as "where/what":
 *   fake/1       the second post on the page called fake in case-03-pages.js
 *   kitchen/bun  the bun in the kitchen photo
 *   1-23/ticket  the ticket on camera 1, in picture 23
 *   1-23/mark:.. something circled by hand, see circling.js
 */

// Any one of these puts the Cook behind the second Hatter account, or in the hat.
const PROOF_POSTS = ["fake/1", "dinner/1", "sale/0", "cook/0"];

// "box" is left, top, width and height, in % of the picture. When two boxes overlap, the smaller one goes last.
// "proves" is one of the two things you need before you can name the thief.
const SPOTS = {
    "kitchen": {
        bun: { text: "Hair in a bun", box: [66, 8, 22, 28], proves: "cook" },
        apron: { text: "A white apron", box: [64, 44, 20, 54], proves: "cook" },
        pepper: { text: "A very big pepper mill", box: [86, 63, 13, 30] },
    },

    // Lantern Row
    "1-21": {
        figure: { text: "Somebody in a tall hat, a long way off", box: [9, 44, 12, 44] },
    },
    "1-22": {
        door: { text: "The mender’s door is open", box: [52, 40, 18, 44] },
    },
    "1-23": {
        figure: { text: "Somebody in a very tall hat, leaving the mender’s", box: [72, 21, 21, 75], proves: "camera" },
        ticket: { text: "The ticket on the hat says 10/9", box: [79, 31, 14, 15], proves: "camera" },
    },

    // Mill Street
    "2-24": {
        figure: { text: "Somebody in a tall hat", box: [69, 30, 15, 64] },
    },

    // The bridge
    "3-10": {
        ticket: { text: "The ticket on the hat says 10/6", box: [52, 14, 12, 13] },
    },
    "3-25": {
        figure: { text: "Somebody in a tall hat", box: [64, 10, 12, 54] },
    },

    // Garden Lane
    "4-26": {
        apron: { text: "White apron, hair in a bun", box: [69, 40, 14, 56], proves: "camera" },
        hat: { text: "Carrying a tall hat with a 10/9 ticket", box: [84, 52, 13, 32], proves: "camera" },
    },
};

const ANSWER = {
    name: /\bcook\b/,
    needs: ["camera", "cook"],
};


