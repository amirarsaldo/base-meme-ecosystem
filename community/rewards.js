// Simple rewards helper

function distributeRewards(recipients, amountPerRecipient) {
  return recipients.map(r => ({ to: r, amount: amountPerRecipient }));
}

module.exports = { distributeRewards };
