const express = require('express');
const client = require('prom-client');

const app = express();
app.use(express.json());

const registry = new client.Registry();
client.collectDefaultMetrics({ register: registry });

app.get('/metrics', async (req, res, next) => {
  try {
    res.set('Content-Type', registry.contentType);
    res.send(await registry.metrics());
  } catch (error) {
    next(error);
  }
});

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