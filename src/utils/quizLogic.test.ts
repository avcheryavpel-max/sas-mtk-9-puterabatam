import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../data/questions';
import { OptionKey } from '../types/quiz';
import {
  countAnswered,
  createNewSession,
  evaluateAnswers,
  formatDuration,
  parseSession,
  validateStudentInput,
} from './quizLogic';

test('curriculum alignment: exactly 40 questions numbered 1..40 in exact indicator sequence', () => {
  assert.equal(QUESTIONS.length, 40);
  QUESTIONS.forEach((q, idx) => {
    assert.equal(q.number, idx + 1);
    if (q.number <= 16) assert.equal(q.topicId, 'persamaan_kuadrat');
    else if (q.number <= 30) assert.equal(q.topicId, 'bangun_ruang');
    else if (q.number <= 36) assert.equal(q.topicId, 'translasi');
    else assert.equal(q.topicId, 'pencerminan');
  });
});

test('difficulty distribution matches 20% Mudah (8), 50% Sedang (20), 30% Sulit (12)', () => {
  const counts = { Mudah: 0, Sedang: 0, Sulit: 0 };
  for (const q of QUESTIONS) {
    counts[q.difficulty] += 1;
  }
  assert.equal(counts.Mudah, 8);
  assert.equal(counts.Sedang, 20);
  assert.equal(counts.Sulit, 12);
});

test('every question has 4 non-empty options, valid answer key, and complete 10-part explanation', () => {
  const keys: OptionKey[] = ['A', 'B', 'C', 'D'];
  for (const q of QUESTIONS) {
    assert.ok(q.questionText.trim().length > 10, `Q${q.number} text missing`);
    assert.ok(keys.includes(q.correctOption), `Q${q.number} invalid key`);
    for (const k of keys) {
      assert.ok(q.options[k].trim().length > 0, `Q${q.number} option ${k} empty`);
      assert.ok(
        q.explanation.I_mengapaOpsiLainSalah[k].trim().length > 5,
        `Q${q.number} distractor explanation ${k} empty`
      );
    }
    assert.ok(q.explanation.A_konsepDasar.trim().length > 10);
    assert.ok(q.explanation.B_teoriSingkat.trim().length > 10);
    assert.ok(q.explanation.C_rumusUtama.trim().length > 2);
    assert.ok(q.explanation.D_diketahui.trim().length > 5);
    assert.ok(q.explanation.E_ditanya.trim().length > 5);
    assert.ok(q.explanation.F_penyelesaian.length >= 2);
    assert.ok(q.explanation.G_pemeriksaan.trim().length > 5);
    assert.ok(q.explanation.H_kesimpulan.trim().length > 5);
    assert.ok(q.explanation.J_highlightRumus.trim().length > 5);
  }
});

test('scoring formula (Jumlah Benar / 40) * 100 and topic breakdowns work accurately', () => {
  const answers: Record<number, OptionKey> = {};
  // Answer first 20 correctly, next 10 wrongly, last 10 unanswered
  for (let i = 1; i <= 20; i++) {
    answers[i] = QUESTIONS[i - 1].correctOption;
  }
  for (let i = 21; i <= 30; i++) {
    const correct = QUESTIONS[i - 1].correctOption;
    answers[i] = correct === 'A' ? 'B' : 'A';
  }
  const result = evaluateAnswers(QUESTIONS, answers, 1000, 61000);
  assert.equal(result.totalQuestions, 40);
  assert.equal(result.correctCount, 20);
  assert.equal(result.wrongCount, 10);
  assert.equal(result.unansweredCount, 10);
  assert.equal(result.score, 50);
  assert.equal(result.percentage, 50);
  assert.equal(result.elapsedSeconds, 60);

  const kuadrat = result.topicBreakdowns.find((t) => t.topicId === 'persamaan_kuadrat');
  assert.equal(kuadrat?.total, 16);
  assert.equal(kuadrat?.correct, 16);
  assert.equal(kuadrat?.percentage, 100);

  const bangun = result.topicBreakdowns.find((t) => t.topicId === 'bangun_ruang');
  assert.equal(bangun?.total, 14);
  assert.equal(bangun?.correct, 4);
  assert.equal(bangun?.wrong, 10);
});

test('student input validation and session serialization round-trip', () => {
  assert.equal(validateStudentInput('', 'IX A').valid, false);
  assert.equal(validateStudentInput('A', 'IX A').valid, false);
  assert.equal(validateStudentInput('Budi Santoso', '').valid, false);
  assert.equal(validateStudentInput('Budi Santoso', 'IX B').valid, true);

  const session = createNewSession('Budi Santoso', 'IX B', 5000);
  session.answers[1] = 'B';
  session.answers[17] = 'D';
  session.currentQuestion = 17;

  const parsed = parseSession(JSON.stringify(session));
  assert.ok(parsed);
  assert.equal(parsed.studentName, 'Budi Santoso');
  assert.equal(parsed.studentClass, 'IX B');
  assert.equal(parsed.answers[1], 'B');
  assert.equal(parsed.answers[17], 'D');
  assert.equal(parsed.currentQuestion, 17);

  const counts = countAnswered(parsed.answers, 40);
  assert.equal(counts.answered, 2);
  assert.equal(counts.unanswered, 38);
  assert.equal(formatDuration(125), '2 menit 5 detik');
});
