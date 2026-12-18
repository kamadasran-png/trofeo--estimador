'use strict';
const assert = require('node:assert/strict');
const Engine = require('./ciervo-engine');

const sample = {
  lengthL: 80, lengthR: 80, browL: 25, browR: 25,
  bezL: 30, bezR: 30, burrL: 22, burrR: 22,
  h1L: 12, h1R: 12, h2L: 10, h2R: 10,
  rawWeight: 6, skull: 'complete_no_jaw', points: 12,
  spreadInside: 60, secondBrowL: 12, secondBrowR: 16, centralLeft: 'yes', centralRight: 'yes'
};
const m = Engine.calculateMeasurements(sample);
assert.equal(m.weight.adjustedKg, 5.3);
assert.equal(m.spread.ratioPercent, 75);
assert.equal(m.spread.points, 2);
assert.equal(m.subtotal, 144.35);
assert.deepEqual(m.secondBrowScores, { left: 0.5, right: 1 });

const crown = Engine.assessCrown([5, 8, 11, 12], [6, 9, 13, 16], 7.5);
assert.equal(crown.total, 8);
assert.equal(crown.counts.short, 4);
assert.equal(crown.counts.medium, 3);
assert.equal(crown.counts.long, 1);

const result = Engine.calculateFinalScore(m, {
  colour: 2, pearling: 2, tineQuality: 2,
  crown: 7.5
}, 1, crown);
assert.equal(result.beautyTotal, 15);
assert.equal(result.total, 158.35);
assert.equal(result.officialHomologation, false);

assert.throws(() => Engine.calculateMeasurements({...sample, rawWeight: 0.5}), /negativo/);
assert.throws(() => Engine.calculateMeasurements({...sample, centralLeft: 'no'}), /medición especial/);
assert.throws(() => Engine.assessCrown([5, 6], [8, 9], 1), /menos de cinco/);
assert.throws(() => Engine.calculateFinalScore(m, {
  colour: 3, pearling: 2, tineQuality: 2,
  secondBrowTines: 2, crown: 7.5
}, 1, crown), /colour/);

console.log('OK: pruebas del motor de ciervo superadas.');
