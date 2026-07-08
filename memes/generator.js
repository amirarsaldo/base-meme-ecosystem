// Simple meme generator helper

const templates = require('./templates');

function generateMeme(templateName, topText, bottomText) {
  const template = templates.find(t => t.name === templateName) || templates[0];
  return {
    template: template.name,
    topText: topText || '',
    bottomText: bottomText || '',
    createdAt: new Date().toISOString()
  };
}

module.exports = { generateMeme };
