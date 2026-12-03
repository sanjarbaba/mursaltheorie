import test from 'node:test';
import assert from 'node:assert/strict';
import * as content from '../api/v1/_game-data.js';
globalThis.MURSAL_CONTENT = content;
const engine = await import('../game/engine.js');

test('An existing Gevarenheld keeps their stars and unlocks all twenty manoeuvre levels in order', () => {
  const prior = engine.freshSave();
  for (let id = 1; id <= 80; id++) prior.levels[id] = { stars: 2, best: 80, xp: 100 };
  prior.worldId = 'hazards';
  const save = engine.normalizeSave(prior);
  assert.equal(save.xp, 8000);
  assert.equal(save.badges.hazards, true);
  assert.equal(save.badges.maneuvers, undefined);
  const levels = content.LEVELS.filter(level => level.worldId === 'maneuvers');
  assert.equal(levels.length, 20);
  assert.deepEqual(new Set(levels.flatMap(level => level.codes)), new Set(Object.keys(content.MANEUVER_QUESTIONS)));
  for (const level of levels) {
    assert.equal(level.number, level.id - 80);
    if (level.id < 100) assert.equal(engine.isUnlocked(save, level.id + 1), false);
    const run = engine.createRun(level.id, save);
    for (const question of run.questions) {
      assert.ok(question.context && question.location && question.explanation);
      engine.answerRun(run, save, question.answer);
      if (run.index + 1 < run.questions.length) engine.nextQuestion(run, save);
    }
    assert.equal(engine.finishRun(run, save).stars, 3);
    assert.equal(Boolean(save.badges.maneuvers), level.number === 20);
  }
  assert.equal(save.levels[80].stars, 2);
});
