// Everything Burrow can find in case 02, in the order it shows up in the results.
// "words" is what the search looks through, all lowercase.
// laptop.js reads this, so the name and the shape have to match case-01-pages.js.

const PAGES = {
  post: {
    site: 'Chirper',
    url: 'chirper.wl/the_hatter',
    title: 'The Hatter',
    about: '@the_hatter. Joined this week.',
    words: 'the_hatter hatter hat white rabbit teacup lane shop awning photo post 5 may',
    hasPhoto: true,
    posts: [
      { when: '5 May, 09:14', text: 'The White Rabbit went in here this morning. Teacup Lane.' },
      { when: '5 May, 09:31', text: 'No need to look on any other street.' },
    ],
  },

  cheesePhoto: {
    site: 'Lookinglass',
    url: 'lookinglass.wl/cheshirecheese',
    title: 'Cheshire Cheese',
    about: 'Posted by cheshirecheese, 1 May',
    words: 'cheshire cheese cat mill street shop front awning striped chimney photo 1 may',
    preview: 'Photo by cheshirecheese, 1 May',
    hasPhoto: true,
    posts: [{ when: 'Caption', text: '“The shop. The Cat was in this one a minute ago.”' }],
  },

  dodoPhoto: {
    site: 'Lookinglass',
    url: 'lookinglass.wl/dodosprizes',
    title: 'Dodo’s Prizes',
    about: 'Posted by dodosprizes, 28 April',
    words: 'dodo dodos prizes prize teacup lane shop front awning striped photo 28 april',
    preview: 'Photo by dodosprizes, 28 April',
    hasPhoto: true,
    posts: [{ when: 'Caption', text: '“Front of the shop, freshly painted.”' }],
  },

  turtlePhoto: {
    site: 'Lookinglass',
    url: 'lookinglass.wl/mockturtlesoup',
    title: 'Mock Turtle Soup',
    about: 'Posted by mockturtlesoup, 30 April',
    words: 'mock turtle soup mill street shop front awning striped chimney photo 30 april',
    preview: 'Photo by mockturtlesoup, 30 April',
    hasPhoto: true,
    posts: [{ when: 'Caption', text: '“Come in. Mind the pot.”' }],
  },

  billPhoto: {
    site: 'Lookinglass',
    url: 'lookinglass.wl/billsladders',
    title: 'Bill’s Ladders',
    about: 'Posted by billsladders, 12 August last year',
    words: 'bill bills ladders ladder lizard mill street shop front awning striped photo august',
    preview: 'Photo by billsladders, 12 August last year',
    hasPhoto: true,
    posts: [{ when: 'Caption', text: '“Open for business.”' }],
  },

  signs: {
    site: 'The Wonderland Gazette',
    url: 'gazette.wl/street-signs',
    title: 'New street signs at last',
    about: 'Friday 5 May. Public notice.',
    words: 'new street sign signs signpost post council gazette notice mill street st 4 may 5 may',
    posts: [
      { text: 'Mill Street got its first ever street sign on Thursday 4 May. It stands on a post by the road.' },
      { text: 'The council has eleven more to put up and one it can’t find.' },
    ],
  },

  wind: {
    site: 'The Wonderland Gazette',
    url: 'gazette.wl/wind',
    title: 'Wind wakes the whole town',
    about: 'Wednesday 3 May. By our reporter outdoors.',
    words: 'wind storm weather gazette news mill street bill bills ladders awning striped hat hatter 3 may 2 may',
    posts: [
      { text: 'Bill’s Ladders at 9 Mill Street lost its awning on Tuesday night. A new one won’t be ready until June.' },
      { text: 'A hat was seen going over the river. It has not been claimed.' },
    ],
  },

  signpost: {
    site: 'Teapot',
    url: 'teapot.wl/t/that-signpost',
    title: 'Who decided to put it THERE',
    about: 'Started by number_seven, 4 May',
    words: 'sign signs signpost post council mill street st cheese shop cheshire neighbour teapot 4 may',
    posts: [
      { when: 'number_seven, 4 May, 16:20', text: 'The new street sign. Right outside the cheese shop. It’s in every photo I take now.' },
      { when: 'soup_fan, 4 May, 16:48', text: 'At least you know what street you’re on.' },
    ],
  },

  chimney: {
    site: 'Teapot',
    url: 'teapot.wl/t/mill-chimney',
    title: 'Best place to see the old mill chimney?',
    about: 'Started by looks_up, 22 April',
    words: 'old mill chimney mill street st view even odd side houses teapot 22 april',
    posts: [
      { when: 'number_seven, 22 April, 10:12', text: 'Look at the even side of Mill Street. It’s right behind the houses. You can’t see it behind the odd side at all.' },
      { when: 'looks_up, 22 April, 10:30', text: 'Thank you. I have been looking up at the wrong side for a week.' },
    ],
  },

  dodo: {
    site: 'Chirper',
    url: 'chirper.wl/dodosprizes',
    title: 'Dodo’s Prizes',
    about: 'Prizes for everyone. 3 Teacup Lane.',
    words: 'dodo dodos prizes prize thimbles thimble teacup lane 3 shop awning striped 5 may',
    posts: [
      { when: '5 May, 08:50', text: 'Open early. Everybody has won, so everybody gets a prize.' },
      { when: '4 May, 12:15', text: 'Yes, the striped awning is ours. No, you can’t have it as a prize.' },
    ],
  },

  turtle: {
    site: 'Chirper',
    url: 'chirper.wl/mockturtlesoup',
    title: 'Mock Turtle Soup',
    about: 'Soup of the evening. 2 Mill Street.',
    words: 'mock turtle soup mill street 2 shop awning striped 5 may',
    posts: [
      { when: '5 May, 11:40', text: 'Soup of the evening is also soup of the lunchtime today.' },
      { when: '1 May, 17:05', text: 'I once had a proper sign over the door. It made me cry, so I took it down.' },
    ],
  },

  bill: {
    site: 'Chirper',
    url: 'chirper.wl/billsladders',
    title: 'Bill’s Ladders',
    about: 'Ladders, long and short. 9 Mill Street.',
    words: 'bill bills ladders ladder lizard mill street 9 shop awning striped wind 3 may',
    posts: [
      { when: '3 May, 07:20', text: 'Well, there goes the front of my shop. Again.' },
      { when: '29 April, 15:30', text: 'No, I will not go down your chimney.' },
    ],
  },

  cheese: {
    site: 'Chirper',
    url: 'chirper.wl/cheshirecheese',
    title: 'Cheshire Cheese',
    about: 'Cheese, mostly there. 6 Mill Street.',
    words: 'cheshire cheese cat grin mill street 6 shop awning striped 5 may',
    posts: [
      { when: '5 May, 07:55', text: 'The Cat has gone out, but the grin is still behind the counter.' },
      { when: '2 May, 13:00', text: 'New cheese in. Some of it is mainly holes.' },
    ],
  },

  hatter: {
    site: 'Chirper',
    url: 'chirper.wl/hatter',
    title: 'The Hatter',
    about: '@hatter. Hats made to order.',
    words: 'hatter hat hats white rabbit account 5 may 3 may',
    posts: [
      { when: '5 May, 10:02', text: 'Somebody is using my name. I have one account and it’s this one.' },
      { when: '3 May, 08:10', text: 'Lost a good hat in the wind last night. If you find it, it’s mine.' },
    ],
  },
};
