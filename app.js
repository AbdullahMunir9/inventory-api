const express = require('express');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'running' });
});

app.post('/stock', (req, res) => {
  const { quantity, sold } = req.body ?? {};

  if (
    !Number.isSafeInteger(quantity) ||
    !Number.isSafeInteger(sold) ||
    quantity < 0 ||
    sold < 0
  ) {
    return res.status(400).json({
      error: 'quantity and sold must be non-negative integers'
    });
  }

  if (sold > quantity) {
    return res.status(400).json({
      error: 'sold cannot exceed quantity'
    });
  }

  return res.json({ remaining: quantity - sold });
});

if (require.main === module) {
  app.listen(3000, '0.0.0.0', () => {
    console.log('Inventory API listening on port 3000');
  });
}

module.exports = app;