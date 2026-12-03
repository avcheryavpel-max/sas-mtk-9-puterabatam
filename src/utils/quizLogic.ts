import {
  EvaluationResult,
  OptionKey,
  QuizQuestion,
  StudentClass,
  StudentSession,
  TopicBreakdown,
  TopicMeta,
} from '../types/quiz';

export const STORAGE_KEY = 'smps_putera_batam_mat_ix_pas_2026_v1';

export const TOPICS: TopicMeta[] = [
  {
    id: 'persamaan_kuadrat',
    sectionLabel: 'BAGIAN I',
    title: 'Persamaan Kuadrat',
    rangeStart: 1,
    rangeEnd: 16,
  },
  {
    id: 'bangun_ruang',
    sectionLabel: 'BAGIAN II',
    title: 'Bangun Ruang',
    rangeStart: 17,
    rangeEnd: 30,
  },
  {
    id: 'translasi',
    sectionLabel: 'BAGIAN III',
    title: 'Translasi',
    rangeStart: 31,
    rangeEnd: 36,
  },
  {
    id: 'pencerminan',
    sectionLabel: 'BAGIAN IV',
    title: 'Pencerminan',
    rangeStart: 37,
    rangeEnd: 40,
  },
];

export const STUDENT_CLASSES: StudentClass[] = ['IX A', 'IX B', 'IX C', 'IX D'];

export function validateStudentInput(
  name: string,
  studentClass: string
): { valid: boolean; error?: string } {
  const trimmed = name.trim();
  if (trimmed.length < 2) {
    return {
      valid: false,
      error: 'Nama lengkap siswa harus diisi minimal 2 huruf.',
    };
  }
  if (!STUDENT_CLASSES.includes(studentClass as StudentClass)) {
    return {
      valid: false,
      error: 'Silakan pilih kelas (IX A, IX B, IX C, atau IX D).',
    };
  }
  return { valid: true };
}

export function createNewSession(
  studentName: string,
  studentClass: StudentClass,
  nowMs: number = Date.now()
): StudentSession {
  return {
    studentName: studentName.trim(),
    studentClass,
    answers: {},
    currentQuestion: 1,
    startedAt: nowMs,
    submittedAt: null,
    isSubmitted: false,
  };
}

export function countAnswered(
  answers: Record<number, OptionKey>,
  totalQuestions: number
): { answered: number; unanswered: number } {
  let answered = 0;
  for (let i = 1; i <= totalQuestions; i++) {
    if (answers[i]) {
      answered++;
    }
  }
  return {
    answered,
    unanswered: Math.max(0, totalQuestions - answered),
  };
}

export function evaluateAnswers(
  questions: QuizQuestion[],
  answers: Record<number, OptionKey>,
  startedAt: number,
  submittedAt: number
): EvaluationResult {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const topicMap = new Map<string, TopicBreakdown>();
  for (const topic of TOPICS) {
    topicMap.set(topic.id, {
      topicId: topic.id,
      sectionLabel: topic.sectionLabel,
      title: topic.title,
      total: 0,
      correct: 0,
      wrong: 0,
      unanswered: 0,
      percentage: 0,
    });
  }

  for (const q of questions) {
    const chosen = answers[q.number];
    const bucket = topicMap.get(q.topicId);
    if (bucket) {
      bucket.total += 1;
    }

    if (!chosen) {
      unansweredCount += 1;
      if (bucket) bucket.unanswered += 1;
    } else if (chosen === q.correctOption) {
      correctCount += 1;
      if (bucket) bucket.correct += 1;
    } else {
      wrongCount += 1;
      if (bucket) bucket.wrong += 1;
    }
  }

  const topicBreakdowns: TopicBreakdown[] = TOPICS.map((t) => {
    const b = topicMap.get(t.id)!;
    const pct = b.total > 0 ? Math.round((b.correct / b.total) * 1000) / 10 : 0;
    return { ...b, percentage: pct };
  });

  // Rumus wajib: Nilai = (Jumlah Jawaban Benar / 40) * 100
  const rawScore = totalQuestions > 0 ? (correctCount / totalQuestions) * 100 : 0;
  const score = Math.round(rawScore * 10) / 10;
  const elapsedSeconds = Math.max(0, Math.floor((submittedAt - startedAt) / 1000));

  return {
    totalQuestions,
    correctCount,
    wrongCount,
    unansweredCount,
    score,
    percentage: score,
    elapsedSeconds,
    topicBreakdowns,
  };
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;

  if (hours > 0) {
    return `${hours} jam ${minutes} menit ${seconds} detik`;
  }
  if (minutes > 0) {
    return `${minutes} menit ${seconds} detik`;
  }
  return `${seconds} detik`;
}

export function parseSession(raw: string | null): StudentSession | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<StudentSession>;
    if (
      typeof parsed !== 'object' ||
      parsed === null ||
      typeof parsed.studentName !== 'string' ||
      !STUDENT_CLASSES.includes(parsed.studentClass as StudentClass)
    ) {
      return null;
    }
    const cleanAnswers: Record<number, OptionKey> = {};
    if (parsed.answers && typeof parsed.answers === 'object') {
      for (const [k, v] of Object.entries(parsed.answers)) {
        const num = Number(k);
        if (
          Number.isInteger(num) &&
          num >= 1 &&
          num <= 40 &&
          (v === 'A' || v === 'B' || v === 'C' || v === 'D')
        ) {
          cleanAnswers[num] = v;
        }
      }
    }
    const currentQ =
      typeof parsed.currentQuestion === 'number' &&
      parsed.currentQuestion >= 1 &&
      parsed.currentQuestion <= 40
        ? Math.floor(parsed.currentQuestion)
        : 1;

    return {
      studentName: parsed.studentName,
      studentClass: parsed.studentClass as StudentClass,
      answers: cleanAnswers,
      currentQuestion: currentQ,
      startedAt: typeof parsed.startedAt === 'number' ? parsed.startedAt : Date.now(),
      submittedAt: typeof parsed.submittedAt === 'number' ? parsed.submittedAt : null,
      isSubmitted: Boolean(parsed.isSubmitted),
    };
  } catch {
    return null;
  }
}

export function loadSessionFromStorage(): StudentSession | null {
  if (typeof window === 'undefined' || !window.localStorage) return null;
  try {
    return parseSession(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export function saveSessionToStorage(session: StudentSession): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearSessionFromStorage(): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage access errors gracefully
  }
}
