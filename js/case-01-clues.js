
// What counts as a clue on the laptop in case 01, and what Alice says about it.
// cafe-1 means the second post on the "cafe" page in case-01-pages.js, they count from 0.

const aliceSays = {
  'cafe-0': 'One white glove. Keep an eye out for it.',
  'cafe-1': 'Pepper, in tea. Who does that?',
  'cafe-2': 'So table 7 looks out on the street.',
  'rabbit-0': 'Same street as the receipt.',
  'rabbit-1': 'Four people. That matches the note.',
  'fair-0': 'That’s a witness for the Hatter.',
  'fair-1': 'Nice hat. It doesn’t help us, though.',
  'hatter-0': 'That’s only what the Hatter says. Did anyone else see it?',
  'hatter-1': 'Good advice, but it isn’t proof.',
  'library-0': 'That’s a witness for the Dormouse.',
  'library-1': 'That backs up the librarian.',
  'dormouse-0': 'That’s only what the Dormouse says. Did anyone else see it?',
  'dormouse-1': 'I’d like to know that too.',
  'court-0': 'That’s a public record for the Knave.',
  'court-1': 'Poor flamingo. Not our case.',
  'knave-0': 'Nobody asked about tarts.',
  'knave-1': 'Thursday was 4 May. What was on that day?',
  'photo-0': 'That’s what the caption says. Does the photo agree?',
  'photo-sign': 'The caption says home. The sign says Teacup Lane.',
  'photo-cup': 'That’s one cup.',
  'photo-cup2': 'Two cups, so two people.',
  'photo-mill': 'Pepper, right next to the tea.',
  'photo-glove': 'One white glove. Somebody else mentioned one of those.',
  'duchess-0': 'At home, seeing nobody. Remember that one.',
  'duchess-1': 'Even tea. Does that remind you of anything?',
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
const clearedNames = {
  hatter: 'the Hatter',
  dormouse: 'the Dormouse',
  knave: 'the Knave',
};

const answer = { name: 'duchess', needs: ['duchess', 'table'] };

// Alice gives the first one you haven't found yet
const hints = [
  ['table', 'Search for the café. Did table 7 ask for anything unusual?'],
  ['hatter', 'Look up the Hatter. Does anyone else say the same thing?'],
  ['dormouse', 'Look up the Dormouse. Did anyone else see it?'],
  ['knave', 'Look up the Knave. Public notices are worth a read.'],
  ['duchess', 'Look up the Duchess. Check the photos as well as the posts.'],
];

// Alice shows you around the first time. She points at the first target that's on screen,
// because the case file is behind a button on phones.
const tour = [
  { targets: ['.search'], text: 'This is Burrow. You can search for a name, a place or a time.' },
  { targets: ['.sites'], text: 'Or open one of the four sites and look around.' },
  { targets: ['#notes-tab'], text: 'Everything you circle goes in Notes, with where you found it. You can write there too.' },
  { targets: ['.sheet', '#file-button'], text: 'This is your case file. When you circle proof that clears someone, I’ll cross out their name. I only do that on this case.' },
  { targets: ['.name-button', '#file-button'], text: 'When you know who it was, pick them in the case file and click “Name the guest”. You’ll need proof first.' },
];



