const { test } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../app');

test('returns the remaining stock for a valid sale', async () => {
  const response = await request(app)
    .post('/stock')
    .send({ quantity: 10, sold: 3 });

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { remaining: 8 });
});

test('rejects a sale that exceeds available stock', async () => {
  const response = await request(app)
    .post('/stock')
    .send({ quantity: 5, sold: 8 });

  assert.equal(response.status, 400);
  assert.equal(response.body.error, 'sold cannot exceed quantity');
});