import test from 'node:test';
import assert from 'node:assert/strict';
import { parseWhen, nextSendTime } from '../src/lib/when.js';

// Thursday 24 Dec 2026, 3:00 PM (tests run with TZ=Asia/Kolkata)
const NOW = new Date(2026, 11, 24, 15, 0);
const at = (txt) => { const p = parseWhen(txt, NOW); return p && `${p.at.getDate()}/${p.at.getMonth() + 1} ${p.at.getHours()}:${String(p.at.getMinutes()).padStart(2, '0')}`; };

test('relative times', () => {
  assert.equal(at('call me in 2 hours'), '24/12 17:00');
  assert.equal(at('in 30 min'), '24/12 15:30');
  assert.equal(at('half an hour'), '24/12 15:30');
  assert.equal(at('do ghante baad'), '24/12 17:00');
});

test('day words and clock times', () => {
  assert.equal(at('call me tomorrow 6 PM'), '25/12 18:00');
  assert.equal(at('tomorrow 6'), '25/12 18:00');
  assert.equal(at('tomorrow 11'), '25/12 11:00');
  assert.equal(at('today 7:30pm'), '24/12 19:30');
  assert.equal(at('after 7'), '24/12 19:00');
  assert.equal(at('call after 2'), '25/12 14:00');
  assert.equal(at('day after tomorrow morning'), '26/12 10:00');
});

test('weekdays, any day not only Saturday', () => {
  assert.equal(at('saturday 11 am'), '26/12 11:00');
  assert.equal(at('sat 11'), '26/12 11:00');
  assert.equal(at('monday evening'), '28/12 18:00');
  assert.equal(at('Wednesday after lunch'), '30/12 14:00');
  assert.equal(at('thursday 10am'), '31/12 10:00');
  assert.equal(at('thursday 5pm'), '24/12 17:00');
  assert.equal(at('sunday'), '27/12 11:00');
});

test('dates', () => {
  assert.equal(at('28 dec 4:30pm'), '28/12 16:30');
  assert.equal(at('2nd january 12'), '2/1 12:00');
  assert.equal(at('5/1 at 6'), '5/1 18:00');
});

test('Hinglish', () => {
  assert.equal(at('kal shaam 6 baje'), '25/12 18:00');
  assert.equal(at('parso subah 10 baje'), '26/12 10:00');
  assert.equal(at('aaj raat 8 baje'), '24/12 20:00');
  assert.equal(at('shanivar 12 baje'), '26/12 12:00');
});

test('nothing to read', () => {
  assert.equal(parseWhen('liked the flat, wants lower floor', NOW), null);
  assert.equal(parseWhen('', NOW), null);
});

test('quiet hours push messages to 9 AM', () => {
  assert.equal(parseWhen('tonight 10 pm', NOW).quiet, true);
  const d = nextSendTime(new Date(2026, 11, 24, 22, 15));
  assert.equal(`${d.getDate()} ${d.getHours()}`, '25 9');
  const e = nextSendTime(new Date(2026, 11, 24, 7, 0));
  assert.equal(`${e.getDate()} ${e.getHours()}`, '24 9');
});
