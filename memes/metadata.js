// Build metadata for a meme asset

function buildMetadata(memeObj) {
  return {
    name: `Meme: ${memeObj.template}`,
    description: `${memeObj.topText} / ${memeObj.bottomText}`,
    created: memeObj.createdAt,
    attributes: []
  };
}

module.exports = { buildMetadata };
