import test from 'node:test';
import assert from 'node:assert/strict';
import { fahrpreis, nightTariff } from '../src/config/tariff';

test('fares follow the district tariff bands', () => {
  assert.equal(fahrpreis(2).toFixed(2), '11.30');
  assert.equal(fahrpreis(10).toFixed(2), '33.10');
  assert.equal(fahrpreis(10, nightTariff).toFixed(2), '35.40');
});
