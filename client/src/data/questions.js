// The first answer is always the right one. The game shuffles them before play.
export const TOPICS = [
  { id: 'history', name: 'History', icon: 'temple', questions: [
    { q: 'Who built the mountain city of Machu Picchu?', a: ['The Inca', 'The Maya', 'The Aztecs', 'The Romans'], fact: 'The Inca built it in the 1400s, high in the Andes of Peru.' },
    { q: 'Who was the first person to walk on the Moon?', a: ['Neil Armstrong', 'Buzz Aldrin', 'Yuri Gagarin', 'Valentina Tereshkova'], fact: 'Armstrong stepped out on 20 July 1969. Buzz Aldrin followed minutes later.' },
    { q: 'What did ancient Egyptians carve on temple walls?', a: ['Hieroglyphs', 'Runes', 'Cuneiform', 'Latin letters'], fact: 'The Rosetta Stone helped scholars read hieroglyphs again in the 1820s.' },
  ] },
  { id: 'cities', name: 'World cities', icon: 'city', questions: [
    { q: 'Which city sits on two continents?', a: ['Istanbul', 'Athens', 'Dubai', 'Lima'], fact: 'The Bosphorus strait runs through Istanbul, with Europe on one side and Asia on the other.' },
    { q: 'What is the capital of Australia?', a: ['Canberra', 'Sydney', 'Melbourne', 'Perth'], fact: 'Canberra was purpose-built as a compromise between rivals Sydney and Melbourne.' },
    { q: 'Which city is famous for canals in place of streets?', a: ['Venice', 'Madrid', 'Vienna', 'Rome'], fact: 'Venice is spread over more than 100 small islands.' },
  ] },
  { id: 'vehicles', name: 'Vehicles', icon: 'car', questions: [
    { q: 'Which vehicle floats on a cushion of air?', a: ['Hovercraft', 'Submarine', 'Tram', 'Catamaran'], fact: 'A hovercraft can cross water, mud, ice and land without stopping.' },
    { q: 'What powers a hybrid car?', a: ['An engine and an electric motor', 'Two petrol engines', 'Only a battery', 'Steam'], fact: 'Hybrids can catch energy while braking and use it again later.' },
    { q: 'How many rails does a monorail run on?', a: ['One', 'Two', 'Three', 'None'], fact: '"Mono" means one, from the Greek word for single.' },
  ] },
  { id: 'travel', name: 'Travel', icon: 'plane', questions: [
    { q: 'Which line splits Earth into north and south?', a: ['The Equator', 'The Prime Meridian', 'The Date Line', 'The Arctic Circle'], fact: 'The Equator is about 40,000 km long.' },
    { q: 'What money would you spend in Japan?', a: ['Yen', 'Won', 'Yuan', 'Baht'], fact: 'The word yen means "round", like a coin.' },
    { q: 'On which continent is the Sahara Desert?', a: ['Africa', 'Asia', 'Australia', 'South America'], fact: 'The Sahara is the largest hot desert in the world.' },
  ] },
  { id: 'lifestyle', name: 'Lifestyle', icon: 'heart', questions: [
    { q: 'Which vitamin can skin make in sunlight?', a: ['Vitamin D', 'Vitamin A', 'Vitamin C', 'Vitamin K'], fact: 'Vitamin D helps your body use calcium to keep bones strong.' },
    { q: 'How much sleep do most teenagers need a night?', a: ['8 to 10 hours', '4 to 5 hours', '6 hours', '12 to 14 hours'], fact: 'Sleep is when your brain files away what you learned that day.' },
    { q: 'Which food has the most protein?', a: ['Lentils', 'Lettuce', 'Honey', 'Apples'], fact: 'Cooked lentils are roughly 9% protein.' },
  ] },
  { id: 'iq', name: 'IQ', icon: 'brain', questions: [
    { q: 'What comes next? 2, 6, 12, 20, …', a: ['30', '28', '26', '32'], fact: 'The gaps grow by two each time: 4, 6, 8, then 10.' },
    { q: 'Which shape is the odd one out?', a: ['Cube', 'Square', 'Triangle', 'Circle'], fact: 'A cube is solid. The other three are flat.' },
    { q: 'All zibs are zabs. All zabs are zobs. So all zibs are…', a: ['Zobs', 'Not zobs', 'Sometimes zobs', 'Impossible to tell'], fact: 'This kind of chain is called a syllogism.' },
  ] },
  { id: 'general', name: 'General knowledge', icon: 'globe', questions: [
    { q: 'How many bones does an adult human have?', a: ['206', '106', '306', '412'], fact: 'Babies have more. Some bones join together as you grow.' },
    { q: 'What is the largest planet in our solar system?', a: ['Jupiter', 'Saturn', 'Earth', 'Neptune'], fact: 'More than 1,300 Earths would fit inside Jupiter.' },
    { q: 'Which gas do plants take in to make food?', a: ['Carbon dioxide', 'Oxygen', 'Helium', 'Nitrogen'], fact: 'Plants turn it into sugar using sunlight and water.' },
  ] },
];
