/*
 * Every page Burrow can find in case 03, in the order the results are listed.
 * "words" is what the search looks through. Keep it lowercase, without accents.
 */
const PAGES = {
    theft: {
        site: "The Wonderland Gazette",
        url: "gazette.wl/watch",
        title: "Gold watch taken while in for repair",
        about: "Saturday 6 May.",
        words: "gold pocket watch stolen theft thief missing repair mender white rabbit gazette news 5 may 6 may",
        posts: [
            { text: "A gold pocket watch was taken from a mender’s bench on Friday night. Nothing else is missing." },
            { text: "The owner told us they would come and talk to us. They are late." },
        ],
    },

    rabbit: {
        site: "Chirper",
        url: "chirper.wl/w.rabbit",
        title: "White Rabbit",
        about: "@w.rabbit",
        words: "white rabbit w.rabbit watch late hare 3 may 6 may",
        posts: [
            { when: "6 May, 09:00", text: "i’m fine. been staying with friends on Mill Street. somebody please find my watch." },
            { when: "3 May, 11:12", text: "watch is two days slow. the Hare’s got it until Saturday." },
        ],
    },

    hare: {
        site: "Chirper",
        url: "chirper.wl/marchhare",
        title: "The March Hare",
        about: "Clocks and watches mended. 4 Lantern Row.",
        words: "march hare clocks clock watches watch mender mended repair lantern row butter 5 may 6 may",
        posts: [
            { when: "6 May, 08:15", text: "Back from the seaside. Door open, bench empty, big clock on the floor. It stopped at twenty to ten." },
            { when: "5 May, 18:06", text: "Shut for the night. The butter is put away." },
        ],
    },

    noise: {
        site: "Teapot",
        url: "teapot.wl/t/lantern-row-noise",
        title: "Did anyone else hear that on Lantern Row?",
        about: "Started by light_sleeper, 6 May",
        words: "lantern row noise crash hat tall hatter mender night 5 may 6 may teapot",
        posts: [
            { when: "light_sleeper, 6 May, 07:40", text: "A big crash last night. I looked out and saw a tall hat going round the corner." },
            { when: "number_seven, 6 May, 07:52", text: "Tall hat? Well, that’ll be the Hatter." },
        ],
    },

    notice: {
        site: "The Wonderland Gazette",
        url: "gazette.wl/street-cameras",
        title: "Council opens up its street cameras",
        about: "Sunday 2 April. Public notice.",
        words: "council street camera cameras cctv security webcam footage town public open lantern row mill street bridge garden lane towncams notice",
        posts: [
            { text: "Anyone can now look through the town’s street cameras at towncams.wl. You don’t need to log in." },
            { text: "They take one picture every ten minutes. Last night’s pictures stay up for a week." },
        ],
    },

    cameras: {
        site: "Town Cameras",
        url: "towncams.wl",
        title: "Town Cameras",
        about: "Run by the council. Open to everyone, no log-in.",
        preview: "Four street cameras, one picture every ten minutes.",
        words: "town cameras camera cams towncams towncams.wl cctv security webcam footage street public council lantern row mill street bridge garden lane",
        posts: [],
    },

    fake: {
        site: "Chirper",
        url: "chirper.wl/the_hatter",
        title: "The Hatter",
        about: "@the_hatter. Joined this week.",
        words: "the_hatter hatter hat lantern row walk pepper 5 may",
        posts: [
            { when: "5 May, 21:02", text: "Off for a walk down Lantern Row, in my hat. It’s me, the Hatter." },
            { when: "5 May, 12:30", text: "Lunch was all right. Needed more pepper." },
        ],
    },

    hatter: {
        site: "Chirper",
        url: "chirper.wl/hatter",
        title: "The Hatter",
        about: "@hatter. Hats made to order.",
        words: "hatter hat hats ticket price 10 6 riddle library 6 may 1 may",
        posts: [
            { when: "6 May, 08:30", text: "I was at riddle night. That other account isn’t me and neither is that hat." },
            { when: "1 May, 10:00", text: "People ask what the ticket means. It’s the price. It’s 10/6. It’s nearly always 10/6." },
        ],
    },

    riddle: {
        site: "Teapot",
        url: "teapot.wl/t/riddle-night",
        title: "Riddle night at the library, Friday 5 May",
        about: "Started by the_librarian, 5 May",
        words: "riddle riddles night library librarian hatter raven teapot 5 may",
        posts: [
            { when: "the_librarian, 5 May, 22:58", text: "The Hatter arrived at eight, asked the one about the raven, and is still here. Nobody has got it." },
            { when: "page_turner, 5 May, 23:10", text: "Please send help." },
        ],
    },

    dinner: {
        site: "The Wonderland Gazette",
        url: "gazette.wl/palace-dinner",
        title: "Dinner at the palace",
        about: "Saturday 6 May. By our reporter at table nine.",
        words: "dinner palace queen duchess cook night off pepper gazette friday 5 may",
        posts: [
            { text: "The Duchess sat beside the Queen from eight until midnight on Friday, and sneezed through the speeches." },
            { text: "With the Duchess’s cook on a night off, the soup was unusually mild." },
        ],
    },

    sale: {
        site: "Teapot",
        url: "teapot.wl/t/odd-payments",
        title: "What’s the oddest thing you’ve been paid in?",
        about: "Started by hatter, 30 April",
        words: "odd oddest paid payment sold sale hat hats tall tallest 10 9 ticket price pepper hatter teapot 30 april",
        posts: [
            { when: "hatter, 30 April, 14:10", text: "Sold the tallest hat I’ve ever made. Only one like it. 10/9, for the extra height. They paid the whole thing in pepper." },
            { when: "billsladders, 30 April, 14:22", text: "Somebody once paid me in snails." },
        ],
    },

    duchess: {
        site: "Chirper",
        url: "chirper.wl/the.duchess",
        title: "The Duchess",
        about: "@the.duchess",
        words: "duchess pepper cook garden lane 5 may 28 april",
        posts: [
            { when: "5 May, 19:15", text: "Off to the palace. The house can look after itself." },
            { when: "28 April, 12:00", text: "Pepper goes in everything. Soup, cake, tea." },
        ],
    },

    soup: {
        site: "Lookinglass",
        url: "lookinglass.wl/duchess.cook",
        title: "Soup day",
        about: "Posted by duchess.cook, 3 May",
        preview: "Photo by duchess.cook, 3 May",
        words: "cook duchess kitchen soup pepper photo garden lane 3 may",
        hasPhoto: true,
        posts: [
            { when: "Caption", text: "“More pepper.”" },
        ],
    },

    cook: {
        site: "Chirper",
        url: "chirper.wl/duchess.cook",
        title: "The Cook",
        about: "@duchess.cook. In the Duchess’s kitchen, Garden Lane.",
        words: "cook duchess kitchen garden lane pepper soup pans 5 may 2 may",
        posts: [
            { when: "5 May, 22:41", text: "Quiet night in. Never left the kitchen." },
            { when: "2 May, 07:30", text: "Who moved my pepper. I have pans and I throw them." },
        ],
    },

    knave: {
        site: "Chirper",
        url: "chirper.wl/knave",
        title: "The Knave of Hearts",
        about: "@knave",
        words: "knave hearts stole stolen thief tarts watch 6 may",
        posts: [
            { when: "6 May, 10:20", text: "Before anybody asks, I didn’t take it. I only do tarts." },
            { when: "5 May, 20:30", text: "Still in court. They’ve started again from the beginning." },
        ],
    },
};



