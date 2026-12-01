const card = (answer, other, picture, question, explanation) =>
  [String(answer), picture, question, explanation, null, [String(answer), String(other)]];

const letters = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
const letterCards = (lowercase) => letters.map((letter, i) => {
  const small = letter.toLowerCase();
  const wrong = letters[(i+1)%letters.length];
  return lowercase
    ? card(small, wrong.toLowerCase(), letter, 'Which small letter matches this capital letter?', 'Capital '+letter+' and small '+small+' are the same letter.')
    : card(letter, wrong, small, 'Which capital letter matches this small letter?', 'Small '+small+' and capital '+letter+' are the same letter.');
});

const actions = [
  ['Playing','Reading','🧒🧩'], ['Dancing','Writing','💃'], ['Clapping','Eating','👏'],
  ['Reading','Cycling','🧒📖'], ['Eating','Running','🧒🥄'], ['Thinking','Brushing','🤔'],
  ['Running','Talking','🏃'], ['Cycling','Walking','🚴'], ['Walking','Dancing','🚶'],
  ['Talking','Clapping','🗣️'], ['Writing','Playing','✍️'], ['Brushing','Thinking','🧒🪥']
].map(([answer,other,picture])=>card(answer,other,picture,'Which action does the picture show?','The person is '+answer.toLowerCase()+'.'));

const comparisons = [
  ['Big','Small','🐘　🐁','Is the elephant big or small compared with the mouse?','The elephant is bigger than the mouse.'],
  ['Small','Big','🐜　🐈','Is the ant big or small compared with the cat?','The ant is smaller than the cat.'],
  ['Tall','Short','▂　█','Is the block on the right tall or short?','The block on the right reaches higher.'],
  ['Short','Tall','█　▂','Is the block on the right tall or short?','The block on the right is shorter.'],
  ['Open','Closed','📖','Is this book open or closed?','The pages of the open book are spread apart.'],
  ['Closed','Open','📕','Is this book open or closed?','The covers of this book are together.'],
  ['Sitting','Standing','🧘','Is this person sitting or standing?','The person is sitting with their legs crossed.'],
  ['Standing','Sitting','🧍','Is this person sitting or standing?','The person is upright on their feet.']
];

const counting = (start) => Array.from({length:10},(_,i)=>{
  const count=start+i;
  return card(count,count===20?19:count+1,'dots:'+count,'How many dots are there?','There are '+count+' dots.');
});

const shapeCards = [
  ['Circle','Square','A circle is round and has no corners.'],
  ['Square','Rectangle','A square has four equal straight sides and four right angles.'],
  ['Rectangle','Triangle','This rectangle has four corners. Its long sides are longer than its short sides.'],
  ['Triangle','Circle','A triangle has three straight sides.'],
  ['Heart','Star','A heart has two rounded bumps at the top.'],
  ['Star','Heart','This star has five points.']
].map(([shape,other,detail])=>card(shape,other,'shape:'+shape,'Which shape do you see?',detail));

const numberOrder = Array.from({length:10},(_,i)=>{
  const number=i*2+1;
  return [
    card(number+1,number===1?3:number-1,number+'  →  ?','Which number comes after '+number+'?',number+' comes just before '+(number+1)+'.'),
    card(number,number===19?18:number+2,'?  →  '+(number+1),'Which number comes before '+(number+1)+'?',number+' comes just before '+(number+1)+'.')
  ];
}).flat();

const aboutMe = [
  ['My name','My lunch','👋','What can you tell a new friend when you introduce yourself?','You can introduce yourself by saying your name.'],
  ['Child','Adult','🧒','Is this person a child or an adult?','A young person like this is a child.'],
  ['Eyes','Knees','🙂','Which of these body parts is on your face?','Your eyes are on your face.'],
  ['Hold it','Smell it','🧸','What can you use your hands to do with a toy?','Your hands can hold a toy.'],
  ['Bedroom','Kitchen','🛏️','Which room usually has a bed for sleeping?','A bedroom is a room where people sleep.'],
  ['Pencil','Pillow','🎒','Which of these could you pack for writing at school?','You can carry a pencil in your school bag.'],
  ['Wash my hands','Touch my shoes','🧼','What is a good habit before eating?','Wash your hands before eating.'],
  ['A trusted adult','By myself','🚸','Who should a young child cross the road with?','Cross the road with a trusted adult.']
];

const body = [
  ['Eyes','Ears','🌈','What helps you see a rainbow?','You see with your eyes.'],
  ['Ears','Lips','🔔','What helps you hear a bell?','You hear with your ears.'],
  ['Nose','Hand','🌹','What helps you smell a rose?','You smell with your nose.'],
  ['Tongue','Head','🍋','What helps you taste something sour?','Your tongue helps you taste.'],
  ['Head','Hand','🧢','Where do you wear a cap?','A cap goes on your head.'],
  ['Lips','Ears','🙂','Which parts touch when you close your mouth gently?','Your lips meet when you close your mouth.'],
  ['Hand','Nose','✋','Which body part do you wave to say hello?','You can wave with your hand.']
];

const animals = [
  ['Domestic animal','Wild animal','🐄','Is a cow domestic or wild?','A cow is a domestic animal people often keep on a farm.'],
  ['Wild animal','Domestic animal','🐅','Is a tiger wild or domestic?','Tigers are wild animals.'],
  ['Domestic animal','Wild animal','🐐','Is a goat domestic or wild?','A goat is a domestic animal people often keep on a farm.'],
  ['Wild animal','Domestic animal','🦓','Is a zebra wild or domestic?','A zebra is a wild animal.']
];
const transport = [
  ['Road','Water','🚌','Where does a bus usually travel?','A bus travels on a road.'],
  ['Water','Air','⛵','Where does a sailboat travel?','A sailboat travels on water.'],
  ['Air','Road','🚁','Where does a helicopter fly?','A helicopter flies through the air.'],
  ['Road','Air','🚲','Where can you ride a bicycle with a grown-up?','A bicycle can travel on a road or bike path.'],
  ['Water','Road','🚢','Where does a ship travel?','A ship travels on water.'],
  ['Air','Water','✈️','Where does an aeroplane fly?','An aeroplane flies through the air.']
];
const festivals = [
  ['Holi','Diwali','🌈','Which festival often includes playing with coloured powder?','Many people play with coloured powder at Holi.'],
  ['Christmas','Holi','🎄','Which festival often has a decorated evergreen tree?','Many families decorate a tree at Christmas.'],
  ['Diwali','Christmas','🪔','Which festival is often celebrated by lighting rows of diyas?','Many families light diyas at Diwali.'],
  ['Eid','Diwali','🌙','Which celebration marks the end of Ramadan?','Eid al-Fitr comes at the end of Ramadan.'],
  ['Gurupurab','Holi','🙏','Which festival can celebrate the birthday of Guru Nanak?','A Gurupurab celebrates an important event connected with a Sikh Guru.']
];

const colours = [
  ['Red','Blue','🟥'], ['Blue','Orange','🟦'], ['White','Black','⬜'],
  ['Orange','Brown','🟧'], ['Pink','Green','🩷'], ['Brown','Pink','🟫'],
  ['Yellow','White','🟨'], ['Green','Red','🟩'], ['Black','Yellow','⬛']
].map(([answer,other,picture])=>card(answer,other,picture,'What colour is shown?','This colour is '+answer.toLowerCase()+'.'));

const produce = [
  ['Apple','Pear','🍎','Which fruit is shown?','This is an apple.'],
  ['Banana','Orange','🍌','Which fruit is shown?','This is a banana.'],
  ['Orange','Banana','🍊','Which fruit is shown?','This is an orange.'],
  ['Pear','Apple','🍐','Which fruit is shown?','This is a pear.'],
  ['Carrot','Potato','🥕','Which vegetable is shown?','This is a carrot.'],
  ['Potato','Carrot','🥔','Which vegetable is shown?','This is a potato.'],
  ['Peas','Potatoes','🫛','What grows as small round seeds inside a pod?','Peas grow inside a pod.'],
  ['Cauliflower','Carrot','🌱','Which vegetable has a head made of many small white florets?','Cauliflower grows in a head of florets.'],
  ['Rose','Marigold','🌹','Which flower is shown?','This is a rose.'],
  ['Marigold','Rose','🌼','Which flower often has round orange or yellow blooms in festival garlands?','Marigolds are often used in festival garlands.']
];
const aroundUs = [
  ['School','Bus stop','🏫','Where can children go to learn in class?','Children learn in class at school.'],
  ['Park','Kitchen','🌳','Where might you go to play on a slide outdoors?','Many parks have playground equipment like slides.'],
  ['Football','Hide-and-seek','⚽','Which game uses a ball that players kick?','In football, players kick a ball.'],
  ['Hide-and-seek','Football','👀','In which game do players hide while one person looks for them?','One player looks for the others in hide-and-seek.'],
  ['Circle','Triangle','shape:Circle','Which shape looks like the face of a round clock?','A round clock face is shaped like a circle.'],
  ['Triangle','Square','shape:Triangle','Which shape shown here has three sides?','A triangle has three sides.'],
  ['Day','Night','☀️','When is it usually bright outdoors?','Sunlight usually makes it bright during the day.'],
  ['Night','Day','🌙⭐','When is it usually dark enough to see lots of stars?','It is usually dark enough to see lots of stars at night.']
];

const rows = items => items.map(args=>card(...args));
const deck = (title,picture,questions) => [title,picture,questions,{spokenQuiz:true}];

export const nurserySyllabus = {
  english:['Nursery English Syllabus','🔤',[
    deck('Capital letters A to Z','🔤',letterCards(false)),
    deck('Small letters a to z','🔡',letterCards(true)),
    deck('Nursery action words','🤸',actions)
  ]],
  math:['Nursery Maths Syllabus','🔢',[
    deck('Comparing objects and actions','⚖️',rows(comparisons)),
    deck('Numbers 1 to 10','🔢',counting(1)),
    deck('Numbers 11 to 20','🔢',counting(11)),
    deck('Nursery shapes','🔺',shapeCards),
    deck('Before and after','🚂',numberOrder)
  ]],
  evs:['Nursery EVS Syllabus','🌱',[
    deck('About myself','👋',rows(aboutMe)),
    deck('My body','👂',rows(body)),
    deck('Domestic and wild animals','🐾',rows(animals)),
    deck('Road water and air transport','🚌',rows(transport)),
    deck('Nursery festivals','🪔',rows(festivals)),
    deck('Nursery colours','🎨',colours),
    deck('Fruits vegetables and flowers','🍎',rows(produce)),
    deck('Around us','🏫',rows(aroundUs))
  ]]
};
