const binaryCard = (answer, other, art, question, explanation) =>
  [answer, art, question, explanation, null, [answer, other]];

const shapes = [
  ['Star','Circle','This star has five points.'],
  ['Triangle','Square','A triangle has three straight sides.'],
  ['Rectangle','Oval','A rectangle has four straight sides and four right angles.'],
  ['Circle','Heart','A circle is round and has no corners.'],
  ['Square','Triangle','A square has four equal sides and four right angles.']
];
const weights = [
  ['Horse','Duck','🐎　🦆',true], ['Cat','Cow','🐈　🐄',false],
  ['Whale','Crab','🦀　🐋',true], ['Mouse','Goat','🐐　🐁',false],
  ['Bear','Bee','🐝　🐻',true]
];
const colours = [
  ['Circle','🟣','🟠','Purple','B','Orange'],
  ['Square','🟨','🟩','Green','A','Yellow'],
  ['Circle','🔵','🔴','Blue','B','Red'],
  ['Square','🟫','🟪','Purple','A','Brown'],
  ['Heart','💚','💛','Yellow','A','Green']
];
const positions = [
  ['Kite','Ball','🪁','⚽','left'], ['Hat','Shoe','🧢','👟','right'],
  ['Drum','Bell','🥁','🔔','left'], ['Book','Key','📘','🔑','right'],
  ['Cup','Spoon','🥛','🥄','left']
];
const groups = [
  ['🐚','shells',3,5,true], ['🍋','lemons',4,2,false],
  ['🧁','cupcakes',6,3,true], ['🐟','fish',2,4,false],
  ['🎈','balloons',2,5,true]
];

export const lkgMaths = shapes.flatMap(([shape, otherShape, explanation], i) => {
  const [animal, otherAnimal, animals, heavier] = weights[i];
  const weight = heavier?'heavier':'lighter';
  const [figure, pictureA, pictureB, colour, otherLabel, otherColour] = colours[i];
  const label = otherLabel==='A'?'B':'A';
  const [left, right, leftArt, rightArt, side] = positions[i];
  const [object, objects, countA, countB, more] = groups[i];
  const groupA = more?countA>countB:countA<countB;
  const otherSide = side==='left'?'right':'left';
  return [
    binaryCard(shape, otherShape, 'shape:'+shape, 'What shape is shown?', explanation),
    binaryCard(animal, otherAnimal, animals, 'Which animal is '+weight+'?', animal+' is '+weight+' than '+otherAnimal.toLowerCase()+'.'),
    binaryCard(figure+' '+label, figure+' '+otherLabel, 'A  '+pictureA+'\nB  '+pictureB,
      'Which '+figure.toLowerCase()+' is '+colour.toLowerCase()+'?', figure+' '+label+' is '+colour.toLowerCase()+'. '+figure+' '+otherLabel+' is '+otherColour.toLowerCase()+'.'),
    binaryCard(side==='left'?left:right, side==='left'?right:left, leftArt+'　'+rightArt,
      'Which object is on the '+side+'?', 'The '+(side==='left'?left:right).toLowerCase()+' is on the '+side+'. The '+(side==='left'?right:left).toLowerCase()+' is on the '+otherSide+'.'),
    binaryCard(groupA?'Group A':'Group B', groupA?'Group B':'Group A', 'A  '+object.repeat(countA)+'\nB  '+object.repeat(countB),
      'Which group has '+(more?'more':'fewer')+' '+objects+'?', 'Group A has '+countA+' '+objects+'. Group B has '+countB+'.')
  ];
});

const senses = [
  ['Ears','Eyes','🎵','Which body parts help you hear music?','Your ears help you hear sounds.'],
  ['Nose','Hands','🌹','Which body part helps you smell a flower?','Your nose helps you smell.'],
  ['Eyes','Ears','🌈','Which body parts help you see a rainbow?','Your eyes help you see colours.'],
  ['Skin','Teeth','🧊','What helps you feel that ice is cold?','Your skin helps you feel cold and warmth.'],
  ['Tongue','Nose','🍯','Which body part helps you taste sweetness?','Your tongue helps you taste sweet foods.']
];
const bodyParts = [
  ['Foot','Hand','🦶'], ['Ear','Nose','👂'], ['Eye','Mouth','👁️'],
  ['Leg','Arm','🦵'], ['Teeth','Tongue','🦷']
];
const nature = [
  ['Red','Blue','🍁','leaf'], ['Yellow','Purple','🌻','flower petals'],
  ['White','Green','❄️','snowflake'], ['Orange','Pink','🍊','orange peel'],
  ['Purple','Brown','🍇','grapes']
];
const fruit = [
  ['Pear','Apple','🍐'], ['Pineapple','Mango','🍍'],
  ['Watermelon','Orange','🍉'], ['Strawberry','Cherry','🍓'], ['Peach','Lemon','🍑']
];
const food = [
  ['Vegetable','🥕','carrot'], ['Fruit','🍎','apple'], ['Vegetable','🥦','broccoli head'],
  ['Fruit','🍒','pair of cherries'], ['Vegetable','🧅','onion']
];
const sides = [
  ['Triangle','Square','Which shape has exactly three straight sides?','A triangle has three straight sides.'],
  ['Circle','Rectangle','Which shape has no corners?','A circle is curved all the way around.'],
  ['Square','Triangle','Which shape has four equal straight sides?','All four sides of a square are the same length.'],
  ['Rectangle','Circle','Which shape has four corners?','A rectangle has four corners.'],
  ['Oval','Triangle','Which shape is curved all the way around?','An oval has a curved edge and no corners.']
];

export const nurseryEvs = senses.flatMap(([answer, other, art, question, explanation], i) => {
  const [part, otherPart, partArt] = bodyParts[i];
  const [colour, otherColour, natureArt, object] = nature[i];
  const [name, otherName, fruitArt] = fruit[i];
  const [category, foodArt, foodName] = food[i];
  const [shape, otherShape, shapeQuestion, shapeExplanation] = sides[i];
  return [
    binaryCard(answer, other, art, question, explanation),
    binaryCard(part, otherPart, partArt, 'Which body part is shown?', 'The picture shows '+(part==='Teeth'?'teeth.':(part==='Ear'||part==='Eye'?'an ':'a ')+part.toLowerCase()+'.')),
    binaryCard(colour, otherColour, natureArt, 'What colour do you see on the '+object+'?', 'In this picture, the colour is '+colour.toLowerCase()+'.'),
    binaryCard(name, otherName, fruitArt, 'Which fruit is in the picture?', 'This fruit is a '+name.toLowerCase()+'.'),
    binaryCard(category, category==='Fruit'?'Vegetable':'Fruit', foodArt, 'Is this pictured food a fruit or a vegetable?', 'Look at the '+foodName+'. It shows '+(category==='Fruit'?'a fruit.':'a vegetable.')),
    binaryCard(shape, otherShape, '📐', shapeQuestion, shapeExplanation)
  ];
});
