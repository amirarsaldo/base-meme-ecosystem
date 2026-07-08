// Campaign scaffolding

const campaigns = [];

function createCampaign(name, reward) {
  const c = { id: campaigns.length + 1, name, reward, created: new Date().toISOString() };
  campaigns.push(c);
  return c;
}

module.exports = { createCampaign, campaigns };
