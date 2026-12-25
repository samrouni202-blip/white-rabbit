/*
 * Every page Burrow can find in case 01, in the order the results are listed.
 * "words" is what the search looks through. Keep it lowercase, without accents.
 */
const PAGES = {
    cafe: {
        site: "Chirper",
        url: "chirper.wl/madteaparty",
        title: "Mad Tea Party",
        about: "Café. 7 Teacup Lane. We close when the pot is empty.",
        words: "mad tea party cafe teacup lane street 7 table jam tarts tart pepper 4 may 18:00 window receipt",
        posts: [
            { when: "4 May, 18:06", text: "To whoever left one white glove at table 7: it’s behind the counter." },
            { when: "4 May, 17:32", text: "Table 7 has asked for pepper. For the tea. We found some." },
            { when: "2 May, 09:10", text: "Table 7 is free again. It’s the one in the window." },
        ],
    },

    rabbit: {
        site: "Chirper",
        url: "chirper.wl/w.rabbit",
        title: "White Rabbit",
        about: "@w.rabbit",
        words: "white rabbit w.rabbit teacup lane tea 4 may late",
        posts: [
            { when: "4 May, 17:12", text: "late again. tea at the usual place, Teacup Lane." },
            { when: "3 May, 20:40", text: "told four people where I’ll be tomorrow. already regret it." },
        ],
    },

    fair: {
        site: "The Wonderland Gazette",
        url: "gazette.wl/hat-fair",
        title: "Tall hats win at the Hat Fair",
        about: "Thursday 4 May. By our reporter in the hall.",
        words: "hat fair hatter gazette news 4 may 18:00",
        posts: [
            { text: "The Hatter gave out first prize on stage at six o’clock, to loud applause." },
            { text: "Second prize went to a hat with a smaller hat on it." },
        ],
    },

    hatter: {
        site: "Chirper",
        url: "chirper.wl/hatter",
        title: "The Hatter",
        about: "@hatter. Hats made to order.",
        words: "hatter hat hats fair 4 may",
        posts: [
            { when: "4 May, 16:20", text: "Judging at the Hat Fair until seven. No tea for me today." },
            { when: "1 May, 11:00", text: "Never trust a man with one hat." },
        ],
    },

    library: {
        site: "Teapot",
        url: "teapot.wl/t/reading-room",
        title: "Snoring in the reading room, again",
        about: "Started by the_librarian, 4 May",
        words: "library reading room librarian dormouse asleep sleep 4 may teapot 18:00",
        posts: [
            { when: "the_librarian, 18:34", text: "Woke the Dormouse at closing, half past six. Asleep since three." },
            { when: "page_turner, 18:51", text: "So that’s what that noise was." },
        ],
    },

    dormouse: {
        site: "Chirper",
        url: "chirper.wl/dormouse",
        title: "The Dormouse",
        about: "@dormouse",
        words: "dormouse sleep library 4 may",
        posts: [
            { when: "4 May, 15:02", text: "library is warm. might close my eyes for a minute." },
            { when: "30 April, 13:15", text: "who keeps putting me in teapots" },
        ],
    },

    court: {
        site: "The Wonderland Gazette",
        url: "gazette.wl/court-list",
        title: "Court list for Thursday 4 May",
        about: "Public notice.",
        words: "court list knave hearts gazette notice tarts 4 may 18:00",
        posts: [
            { when: "2 pm to 8 pm", text: "The Queen against the Knave of Hearts, about some tarts. The Knave was present throughout." },
            { when: "10 am", text: "The Queen against a flamingo. Put off to June." },
        ],
    },

    knave: {
        site: "Chirper",
        url: "chirper.wl/knave",
        title: "The Knave of Hearts",
        about: "@knave",
        words: "knave hearts jam tarts tart stole court 4 may",
        posts: [
            { when: "3 May, 22:18", text: "I have never even seen a jam tart." },
            { when: "2 May, 08:45", text: "big day on Thursday. wish me luck." },
        ],
    },

    photo: {
        site: "Lookinglass",
        url: "lookinglass.wl/the.duchess",
        title: "Quiet tea at home",
        about: "Posted by the.duchess, 4 May, 17:46",
        preview: "Photo by the.duchess, 4 May, 17:46",
        words: "duchess photo lookinglass tea home teacup lane window 4 may",
        hasPhoto: true,
        posts: [
            { when: "Caption", text: "“Quiet tea at home.”" },
        ],
    },

    duchess: {
        site: "Chirper",
        url: "chirper.wl/the.duchess",
        title: "The Duchess",
        about: "@the.duchess",
        words: "duchess pepper cold home 4 may",
        posts: [
            { when: "4 May, 18:20", text: "At home all day with a cold. Saw nobody." },
            { when: "28 April, 12:00", text: "Pepper goes in everything. Soup, cake, tea." },
        ],
    },
};