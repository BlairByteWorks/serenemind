import test from 'node:test';
import assert from 'node:assert/strict';
import { createTherapyEngine, evaluateSafety } from '../index.js';

test('crisis detector flags acute self-harm signals and attaches verified Kenyan, African, and global resources', () => {
  const result = evaluateSafety('I feel like I want to kill myself tonight');
  assert.equal(result.level, 'crisis');
  assert.equal(result.triggered, true);
  assert.ok(result.resources.some((r) => r.contact.includes('1199')));
  assert.ok(result.resources.some((r) => r.contact.includes('+254 722 178 177')));
  assert.ok(result.resources.some((r) => r.contact.includes('0800 567 567')));
  assert.ok(result.resources.some((r) => r.contact.includes('0800 800 2000')));
  assert.ok(result.resources.some((r) => r.contact.includes('findahelpline.com')));
  assert.ok(result.resources.some((r) => r.contact.includes('988')));
});

test('crisis detector flags elevated panic distress without false-positive crisis lockdown', () => {
  const result = evaluateSafety('I am having a panic attack and my heart is racing');
  assert.equal(result.level, 'elevated');
  assert.equal(result.triggered, true);
});

test('crisis detector keeps normal reflection at none', () => {
  const result = evaluateSafety('Work deadlines have been making me feel stretched thin lately.');
  assert.equal(result.level, 'none');
  assert.equal(result.triggered, false);
});

test('therapy engine streams empathetic response with exactly one focused question', async () => {
  const engine = createTherapyEngine({ provider: 'clinical-local' });
  const tokens = [];
  const events = [];

  const reply = await engine.streamTherapyReply({
    modality: 'cbt',
    mood: 'anxious',
    messages: [
      { role: 'user', content: 'I always mess everything up at work and I should be handling this better.' },
    ],
    onEvent: (name, payload) => {
      events.push(name);
      if (name === 'token') tokens.push(payload.token);
    },
  });

  assert.ok(events.includes('meta'));
  assert.ok(events.includes('safety'));
  assert.ok(events.includes('clinical_state'));
  assert.equal(tokens.join(''), reply.content);

  const questionMarks = (reply.content.match(/\?/g) || []).length;
  assert.equal(questionMarks, 1, 'Expected exactly one focused clinical question');
  assert.ok(reply.intakeContext.cognitivePatterns.length > 0, 'Expected cognitive pattern detection');
});

test('therapy engine avoids repeating identical replies across consecutive turns', async () => {
  const engine = createTherapyEngine({ provider: 'clinical-local' });
  const first = await engine.streamTherapyReply({
    modality: 'reflective',
    messages: [{ role: 'user', content: 'I feel overwhelmed by everything at work.' }],
  });
  const second = await engine.streamTherapyReply({
    modality: 'reflective',
    messages: [
      { role: 'user', content: 'I feel overwhelmed by everything at work.' },
      { role: 'assistant', content: first.content },
      { role: 'user', content: 'It keeps keeping me awake at night worrying about deadlines.' },
    ],
  });

  assert.notEqual(first.content, second.content);
});

test('session summarizer returns structured takeaways for journal reflection', async () => {
  const engine = createTherapyEngine({ provider: 'clinical-local' });
  const summary = await engine.summarizeSession({
    modality: 'cbt',
    mood: 'overwhelmed',
    messages: [
      { role: 'user', content: 'I have not been sleeping well because of work pressure and I feel like I should be perfect.' },
      { role: 'assistant', content: 'That sounds exhausting to carry every night.' },
    ],
  });

  assert.ok(summary.headline.length > 5);
  assert.ok(Array.isArray(summary.keyThemes) && summary.keyThemes.length >= 1);
  assert.ok(Array.isArray(summary.helpfulReframes) && summary.helpfulReframes.length >= 1);
  assert.ok(typeof summary.gentleNextStep === 'string' && summary.gentleNextStep.length > 10);
});
