// Full papers use catalogue IDs. Quick and chapter tests use legacy numbers.
function isFreeMock(mockId) {
  if (mockId === 'IAT_FULL_01') return true;
  if (typeof mockId !== 'string' && typeof mockId !== 'number') return false;
  const id = Number(mockId);
  return Number.isInteger(id) && ((id >= 1 && id <= 10) || (id >= 41 && id <= 48));
}

module.exports = { isFreeMock };
