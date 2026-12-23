const test = require('node:test');
const assert = require('node:assert');
const S = require('./engine.js');
const ids = (s) => S.review(s).notes.map((n) => n.id);
const good = {
  title: 'The export nobody used',
  situation: 'Customers kept asking for an export button and it was next on the list.',
  action: 'I read 40 support tickets and called six customers. I found they wanted a weekly email, so I cut scope and built that first.',
  result: 'It shipped in two weeks and 300 accounts switched it on.',
};

test('a complete story has no notes', () => {
  assert.deepStrictEqual(ids(good), []);
  assert.strictEqual(S.review(good).strength, 5);
});
test('an empty story gets a note for each missing part', () => {
  assert.deepStrictEqual(ids({ title: 'x' }), ['thin-situation', 'thin-action', 'thin-result']);
});
test('notices "we" doing the work', () => {
  assert.ok(ids({ ...good, action: 'We read the tickets, then we built the thing and we launched it together.' }).includes('we'));
});
test('notices a result with no number', () => {
  assert.ok(ids({ ...good, result: 'Everyone was very happy with how it went.' }).includes('number'));
});
test('notices a long setup', () => {
  assert.ok(ids({ ...good, situation: good.situation.repeat(4) }).includes('slow'));
});
test('finds skills from the words used', () => {
  const s = S.skills(good);
  assert.ok(s.customer && s.priority && s.delivery);
  assert.ok(!s.conflict);
});
test('matches the start of words only', () => {
  assert.ok(!S.skills({ title: '', situation: 'The travelled road was misled.', action: '', result: '' }).leadership);
});
test('your own tags always count', () => {
  assert.strictEqual(S.skills({ title: 'x', tags: ['conflict'] }).conflict, 3);
});
test('questions with no matching story are left as gaps', () => {
  const m = S.match([good]);
  const failed = m.rows.find((r) => r.question.text.includes('project that failed'));
  assert.strictEqual(failed.story, null);
  assert.ok(m.gaps > 0);
});
test('spreads questions over stories that fit equally well', () => {
  const a = { ...good, title: 'A', tags: ['priority'] }, b = { ...good, title: 'B', tags: ['priority'] };
  const m = S.match([a, b], S.QUESTIONS.filter((q) => q.skill === 'priority'));
  assert.deepStrictEqual(new Set(m.rows.map((r) => r.story.title)), new Set(['A', 'B']));
});
test('no stories means every question is a gap', () => {
  assert.strictEqual(S.match([]).gaps, S.QUESTIONS.length);
  assert.ok(S.coverage([]).every((c) => !c.stories.length));
});
