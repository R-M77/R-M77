const test = require("node:test");
const assert = require("node:assert/strict");
const { sampleAt } = require("../docs/lens.js");

test("zero distortion preserves coordinates and the center stays fixed", () => {
  assert.deepEqual(sampleAt(0.7, -0.9, 0), [0.7, -0.9]);
  assert.deepEqual(sampleAt(0, 0, 0.14), [0, 0]);
});

test("the initial point and far corner map to the expected source", () => {
  const [x, y] = sampleAt(0.75, -0.5, 0.13);
  assert.ok(Math.abs(x - 0.67078125) < 1e-12);
  assert.ok(Math.abs(y + 0.4471875) < 1e-12);
  assert.deepEqual(sampleAt(1, -1, 0.14), [0.72, -0.72]);
});

test("the diagonal stays ordered out to the corners at maximum distortion", () => {
  let prev = 0;
  for (let i = 1; i <= 1000; i++) {
    const [x, y] = sampleAt(i / 1000, i / 1000, 0.14);
    assert.ok(x > prev && x === y && x <= i / 1000);
    prev = x;
  }
});
