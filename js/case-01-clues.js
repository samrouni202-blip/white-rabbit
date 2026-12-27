

// What counts as a clue on the laptop in case 01, and what Alice says about it.
// cafe-1 means the second post on the "cafe" page in case-01-pages.js, they count from 0.

const aliceSays = {
  'cafe-0': 'The Rabbit wears white gloves.',
  'cafe-1': 'That’s unusual.',
  'cafe-2': 'So table 7 looks out on the street. Worth remembering.',
  'rabbit-0': 'That puts the Rabbit there. Who else?',
  'rabbit-1': 'Four people. They’re the four names in your case file.',
  'fair-0': 'That’s somebody else saying it. Check the time.',
  'fair-1': 'Nice hat. Not a clue.',
  'hatter-0': 'That’s only the Hatter’s word. Did anyone else see it?',
  'hatter-1': 'Good advice. Not a clue.',
  'library-0': 'That’s a second source. Check the time.',
  'library-1': 'That backs up the librarian.',
  'dormouse-0': 'It’s a start. Did anyone see the Dormouse there?',
  'dormouse-1': 'A fair question. Not a clue.',
  'court-0': 'That’s a public record. Check the time.',
  'court-1': 'Not a clue.',
  'knave-0': 'Two jam tarts on the receipt. Suspicious, but it’s not proof.',
  'knave-1': 'Thursday was 4 May. Where was the Knave going?',
  'photo-0': 'That’s what it says. What does the photo show?',
  'photo-sign': 'Now compare that with the caption.',
  'photo-cup': 'One cup. Is there another?',
  'photo-cup2': 'That makes two cups.',
  'photo-mill': 'Funny thing to have next to the tea.',
  'photo-glove': 'One white glove. Whose is that?',
  'duchess-0': 'That’s only the Duchess’s word. Check it against something else.',
  'duchess-1': 'Odd habit.',
};

// the buttons on the Duchess's photo
const photoSpots = {
  sign: 'The street sign outside says Teacup Ln',
  cup: 'A cup of tea',
  cup2: 'A second cup of tea',
  mill: 'A pepper mill',
  glove: 'One white glove',
};

// things you can circle in the folder, case-01.js saves these
const folderClues = {
  address: ['7 Teacup Lane', 'The receipt'],
  time: ['4 May, 18:00', 'The receipt'],
  table: ['Table 7', 'The receipt'],
  guests: ['Guests: 2', 'The receipt'],
  tea: ['2 pots of tea', 'The receipt'],
  tarts: ['2 jam tarts', 'The receipt'],
  sign: ['The sign says Teacup Ln', 'The last photo'],
  clock: ['The clock says 18:00:45', 'The last photo'],
  rabbit: ['The Rabbit, alone', 'The last photo'],
  lamp: ['A street lamp', 'The last photo'],
  hatter: ['The Hatter knew about the tea', 'The Rabbit’s note'],
  dormouse: ['The Dormouse knew about the tea', 'The Rabbit’s note'],
  knave: ['The Knave knew about the tea', 'The Rabbit’s note'],
  duchess: ['The Duchess knew about the tea', 'The Rabbit’s note'],
};

// the clues that fill in a line of the case file
const proofs = {
  'cafe-1': 'table',
  'fair-0': 'hatter',
  'library-0': 'dormouse',
  'court-0': 'knave',
  'photo-sign': 'duchess',
};

const facts = {
  table: ['Asked for pepper in the tea.', 'Mad Tea Party, Chirper'],
  hatter: ['On stage at six o’clock.', 'Hat Fair report, Gazette'],
  dormouse: ['Asleep in the library until 18:30.', 'The librarian, Teapot'],
  knave: ['In court until eight.', 'Court list, Gazette'],
  duchess: ['Says “at home”. Photo shows Teacup Ln.', 'Quiet tea at home, Lookinglass'],
};

// these three were somewhere else at six
const cleared = ['hatter', 'dormouse', 'knave'];

const answer = { name: 'duchess', needs: ['duchess', 'table'] };

// Alice gives the first one you haven't found yet
const hints = [
  ['table', 'Has the café posted anything about that day?'],
  ['hatter', 'Look up the Hatter. Does anyone else say the same thing?'],
  ['dormouse', 'Look up the Dormouse. Did anyone else see it?'],
  ['knave', 'Look up the Knave. Public notices are worth a read.'],
  ['duchess', 'Look up the Duchess. Check the photos as well as the posts.'],
];

// Alice shows you around the first time. "tab" is what's open on the laptop, and "file" means
// it's about the case file, which is behind a button on phones.
// Where the card goes and what's dark on each step is in case-file.css.
const tour = [
  {
    tab: 'notes',
    title: 'This is Notes',
    text: 'Everything you circle shows up here, with where you found it. If you circled anything in the folder, it’s here already.',
  },
  {
    tab: 'notes',
    title: 'You can type here',
    text: 'Click the page and write whatever you want to remember. “Put in my notes” copies over something you circled.',
  },
  {
    tab: 'burrow',
    title: 'This is Burrow',
    text: 'It’s how you search. Type a name, a place or a time in the box at the top.',
  },
  {
    tab: 'burrow',
    title: 'These are the four sites',
    text: 'Click one to look around. Click the word burrow whenever you want to come back here.',
  },
  {
    tab: 'burrow',
    file: true,
    title: 'I’ll cross names out for you',
    text: 'When you circle proof that clears someone, I’ll cross out their name. I only do that on this case. After this one, you’ll have to do it alone.',
  },
  {
    tab: 'burrow',
    file: true,
    title: 'This is how you finish',
    text: 'When you think you know who it was, click their name. Then click Name the guest. You’ll need proof in your file first.',
  },
];



