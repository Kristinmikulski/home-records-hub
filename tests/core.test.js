const test = require('node:test');
const assert = require('node:assert/strict');
const core = require('../src/core.js');

const today = new Date(2027, 0, 10);

test('counts days to a warranty date using local calendar days', () => {
  assert.equal(core.daysUntil('2027-01-10', today), 0);
  assert.equal(core.daysUntil('2027-01-12', today), 2);
  assert.equal(core.daysUntil('2027-01-08', today), -2);
});

test('rejects invalid calendar dates', () => {
  assert.equal(core.daysUntil('2027-02-29', today), null);
  assert.equal(core.daysUntil('not-a-date', today), null);
});

test('labels warranty states and the 90 day reminder window', () => {
  assert.equal(core.warrantyStatus('', today).state, 'none');
  assert.equal(core.warrantyStatus('2027-01-10', today).state, 'today');
  assert.equal(core.warrantyStatus('2027-04-10', today).state, 'soon');
  assert.equal(core.warrantyStatus('2027-04-11', today).state, 'active');
  assert.equal(core.warrantyStatus('2027-01-09', today).state, 'expired');
});

test('summarizes active and soon-to-expire warranties', () => {
  const records = [
    { warranty: '2027-01-10' },
    { warranty: '2027-02-01' },
    { warranty: '2027-05-01' },
    { warranty: '2027-01-09' },
    { warranty: '' }
  ];
  assert.deepEqual(core.summarize(records, today), { total: 5, active: 3, soon: 2 });
});

test('searches the useful record fields without case sensitivity', () => {
  const record = { name: 'Kitchen Roof', kind: 'Renovation', brand: 'Acme Roofing', model: '', notes: '10 year workmanship coverage' };
  assert.equal(core.matchesSearch(record, 'ACME'), true);
  assert.equal(core.matchesSearch(record, 'coverage'), true);
  assert.equal(core.matchesSearch(record, 'dishwasher'), false);
  assert.equal(core.matchesSearch(record, '   '), true);
});

test('checks required record name, type, and entered dates', () => {
  assert.deepEqual(core.validateRecord({ name: 'Roof', kind: 'Renovation', date: '', warranty: '' }), []);
  assert.deepEqual(core.validateRecord({ name: ' ', kind: 'Unknown', date: '2027-02-29', warranty: '' }), [
    'Add a name.', 'Choose a valid record type.', 'Enter a valid work date.'
  ]);
});

test('sorts known warranty dates before records without a date', () => {
  const sorted = core.sortRecords([
    { name: 'No date', warranty: '' },
    { name: 'Later', warranty: '2027-03-01' },
    { name: 'Sooner', warranty: '2027-02-01' }
  ]);
  assert.deepEqual(sorted.map(record => record.name), ['Sooner', 'Later', 'No date']);
});
