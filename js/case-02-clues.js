// What you can circle in case 02, and what counts as proof.
// Nobody tells you what's a clue in this one, so there's nothing for Alice to say about them.

// Everything in the shop photos: what it's called in your notes, then left, top, width and height in %.
// The names on the left are pages in case-02-pages.js.
const photoSpots = {
  post: {
    windows: ['Three windows upstairs', 45, 4, 51, 27],
    shop: ['The shop window is dark', 44, 51, 31, 27],
    awning: ['A striped awning', 39, 35, 41, 16],
    door: ['The door is to the right of the shop window', 79, 46, 17, 40],
    chimney: ['A tall chimney behind the houses', 13, 8, 14, 13],
    sign: ['The sign says Mill St', 13, 18, 36, 18],
  },
  dodoPhoto: {
    windows: ['Two windows upstairs', 48, 4, 44, 27],
    awning: ['A striped awning', 39, 35, 41, 16],
    door: ['The door is to the right of the shop window', 79, 46, 17, 40],
    sign: ['The sign on the wall says Teacup Ln', 2, 16, 37, 17],
  },
  turtlePhoto: {
    windows: ['Three windows upstairs', 45, 4, 51, 27],
    awning: ['A striped awning', 57, 37, 42, 16],
    door: ['The door is to the left of the shop window', 42, 41, 16, 39],
    chimney: ['A tall chimney behind the houses', 13, 8, 14, 30],
  },
  billPhoto: {
    windows: ['Three windows upstairs', 45, 4, 51, 27],
    awning: ['A striped awning', 39, 35, 41, 16],
    door: ['The door is to the right of the shop window', 79, 46, 17, 40],
    houses: ['Rooftops, and nothing behind them', 1, 33, 38, 22],
  },
  cheesePhoto: {
    windows: ['Three windows upstairs', 45, 4, 51, 27],
    awning: ['A striped awning', 39, 35, 41, 16],
    door: ['The door is to the right of the shop window', 79, 46, 17, 40],
    chimney: ['A tall chimney behind the houses', 13, 8, 14, 30],
  },
};

// which drawing in case-02-laptop.html goes on which page, and what it says for screen readers
const shopPhotos = {
  post: ['#photo-post', 'A small shop with a striped awning. A street sign in front of it says Mill St.'],
  dodoPhoto: ['#photo-dodo', 'A shop with a striped awning, next to a wall with a sign that says Teacup Ln.'],
  turtlePhoto: ['#photo-turtle', 'A shop with a striped awning and a pot of soup outside.'],
  billPhoto: ['#photo-bill', 'A shop with a striped awning and a ladder leaning next to it.'],
  cheesePhoto: ['#photo-cheese', 'A small shop with a striped awning.'],
};

// things you can circle in the folder, case-02.js saves these
// the ones in the photo are in photoSpots.post, because it's the same photo
const folderClues = {
  account: ['Posted by @the_hatter', 'The post'],
  claim: ['“The White Rabbit went in here this morning.”', 'The post'],
  caption: ['The caption says Teacup Lane', 'The post'],
  posted: ['Posted 5 May, 09:14', 'The post'],
  dodo: ['Dodo’s Prizes has a striped awning', 'Mary Ann’s list'],
  turtle: ['Mock Turtle Soup has a striped awning', 'Mary Ann’s list'],
  bill: ['Bill’s Ladders has a striped awning', 'Mary Ann’s list'],
  cheese: ['Cheshire Cheese has a striped awning', 'Mary Ann’s list'],
};

// You need the sign, and one thing that ties it to your shop.
// signpost-0 is the first post on the "signpost" page, they count from 0.
const streetProof = ['post-sign'];
const shopProof = [
  'signpost-0',
  'cheesePhoto-windows',
  'cheesePhoto-awning',
  'cheesePhoto-door',
  'cheesePhoto-chimney',
];

const answer = 'cheese';

// Alice gives you the next one every time you ask, then starts again
const signHints = [
  'Look at the whole photo in the post. Is there anything you can read?',
  'Forget the caption for a minute. What does the photo itself tell you?',
];

const shopHints = [
  'The shops post photos of themselves. Put them next to this one and look for differences.',
  'Some photos are older than others. Check the dates.',
  'Something in the photo is new. Find out when it got there.',
  'Neighbours notice everything. Have you read Teapot?',
  'What’s behind the houses? Somebody might know where you can see that from.',
];
