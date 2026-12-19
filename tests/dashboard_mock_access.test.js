const test = require('node:test');
const assert = require('node:assert/strict');
const { isFreeMock } = require('../backend/services/mockAccess');

test('the first full mock is free and all other full mocks require Pro', () => {
  for (let n = 1; n <= 45; n++) {
    const paper = 'IAT_FULL_' + String(n).padStart(2, '0');
    assert.equal(isFreeMock(paper), n === 1, paper);
  }
});

test('numeric quick and chapter access stays unchanged', () => {
  const free = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 41, 42, 43, 44, 45, 46, 47, 48]);
  for (let n = 0; n <= 319; n++) {
    assert.equal(isFreeMock(n), free.has(n));
    assert.equal(isFreeMock(String(n)), free.has(n));
  }
  for (const invalid of [null, undefined, true, [1], {}, 1.5, '', 'IAT_FULL_01_extra']) {
    assert.equal(isFreeMock(invalid), false);
  }
});
