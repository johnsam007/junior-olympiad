const colours = [
  ['🍋','lemon','Yellow','Purple'], ['🥕','carrot','Orange','Blue'],
  ['🥦','broccoli','Green','Pink'], ['🥥','coconut shell','Brown','Red'],
  ['🍆','aubergine','Purple','Yellow'], ['🍓','strawberry','Red','Green'],
  ['☁️','cloud','White','Orange'], ['🪙','coin','Gold','Purple']
];
const letters = [
  ['D','E','B'], ['F','G','H'], ['I','J','H'], ['K','L','M'],
  ['N','O','M'], ['P','Q','R'], ['T','U','S'], ['X','Y','W']
];
const initials = [
  ['🐢','turtle','T','P'], ['🐰','rabbit','R','B'], ['🐍','snake','S','K'],
  ['🐘','elephant','E','F'], ['🍍','pineapple','P','L'], ['🍒','cherries','C','R'],
  ['🍉','watermelon','W','M'], ['🍑','peach','P','B']
];
const actions = [
  ['🏃','Running','Swimming'], ['🏊','Swimming','Running'],
  ['✍️','Writing','Clapping'], ['👏','Clapping','Writing'],
  ['🚴','Cycling','Sleeping'], ['😴','Sleeping','Cycling'],
  ['🚶','Walking','Skating'], ['🤸','Doing a cartwheel','Sitting']
];

export const nurseryEnglish = colours.flatMap(([art, object, colour, other], i) => {
  const [letter, next, distractor] = letters[i];
  const [picture, noun, initial, wrongInitial] = initials[i];
  const [actionPicture, action, wrongAction] = actions[i];
  return [
    [colour, art, 'What colour is the '+object+' in the picture?', 'The picture shows the colour '+colour.toLowerCase()+'.', null, [colour, other]],
    [next, letter+'  →  ?', 'Which letter comes after '+letter+'?', next+' comes after '+letter+'.', null, [next, distractor]],
    [initial, picture, i<4?'Which letter starts the name of this animal?':'Which letter starts the name of this fruit?', 'The word '+noun+' starts with '+initial+'.', null, [initial, wrongInitial]],
    [action, actionPicture, 'What action does this picture show?', 'This picture shows someone '+action.toLowerCase()+'.', null, [action, wrongAction]]
  ];
});
