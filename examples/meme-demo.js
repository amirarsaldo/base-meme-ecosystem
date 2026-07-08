const { generateMeme } = require('../memes/generator');
const { buildMetadata } = require('../memes/metadata');

const meme = generateMeme('drake', 'Top text', 'Bottom text');
console.log('Meme:', meme);
console.log('Metadata:', buildMetadata(meme));
