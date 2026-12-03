import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  XCircle,
  MinusCircle,
  Clock,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Grid,
  X,
} from 'lucide-react';
import { EvaluationResult, OptionKey, QuizQuestion, StudentSession } from '../types/quiz';
import { formatDuration, TOPICS } from '../utils/quizLogic';
import { MathDiagram } from './MathDiagram';
import { MathText } from './MathText';
import { ExplanationPanel } from './ExplanationPanel';
import { MrJoAudioBar } from './MrJoAudioBar';

interface ResultsScreenProps {
  session: StudentSession;
  questions: QuizQuestion[];
  evaluation: EvaluationResult;
  onConfirmReset: () => void;
}

type FilterMode = 'all' | 'correct' | 'wrong' | 'unanswered';
const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  session,
  questions,
  evaluation,
  onConfirmReset,
}) => {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [openExplanations, setOpenExplanations] = useState<Record<number, boolean>>({});
  const [confirmReset, setConfirmReset] = useState(false);
  const [showJumpDrawer, setShowJumpDrawer] = useState(false);

  const toggleExplanation = (num: number) => {
    setOpenExplanations((prev) => ({
      ...prev,
      [num]: !prev[num],
    }));
  };

  const filteredQuestions = questions.filter((q) => {
    const chosen = session.answers[q.number];
    if (filter === 'correct') return chosen === q.correctOption;
    if (filter === 'wrong') return Boolean(chosen) && chosen !== q.correctOption;
    if (filter === 'unanswered') return !chosen;
    return true;
  });

  const handleJumpToQuestion = (num: number) => {
    setFilter('all');
    setShowJumpDrawer(false);
    setTimeout(() => {
      const el = document.getElementById(`review-q-${num}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const scorePredicate =
    evaluation.score >= 85
      ? { label: 'Sangat Baik', color: 'text-emerald-700' }
      : evaluation.score >= 70
        ? { label: 'Baik', color: 'text-teal-700' }
        : evaluation.score >= 55
          ? { label: 'Cukup', color: 'text-amber-700' }
          : { label: 'Perlu Penguatan', color: 'text-rose-700' };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Sticky TOP Navigation & Filter Bar (NO bottom controls!) */}
      <header className="sticky top-0 z-40 bg-teal-900 text-white border-b border-teal-800 shadow-sm">
        <div className="max-w-5xl mx-auto px-3 sm:px-6">
          <div className="py-2.5 flex items-center justify-between gap-2 border-b border-teal-800/80">
            <div className="min-w-0">
              <p className="text-[11px] text-teal-200 font-medium truncate">
                HASIL EVALUASI · {session.studentName} ({session.studentClass})
              </p>
              <p className="text-xs font-bold text-white truncate tabular-nums">
                Nilai Akhir: {evaluation.score} / 100 ({evaluation.correctCount} Benar dari {evaluation.totalQuestions})
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setShowJumpDrawer((v) => !v)}
                aria-expanded={showJumpDrawer}
                className="min-h-[38px] px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-teal-800 hover:bg-teal-700 text-white inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Grid className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Daftar Soal</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Reset / Latihan Ulang</span>
              </button>
            </div>
          </div>

          {/* Filter Tabs at TOP */}
          <div className="py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                filter === 'all'
                  ? 'bg-white text-teal-900'
                  : 'bg-teal-800/70 text-teal-100 hover:bg-teal-800'
              }`}
            >
              Semua ({evaluation.totalQuestions})
            </button>
            <button
              type="button"
              onClick={() => setFilter('correct')}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                filter === 'correct'
                  ? 'bg-emerald-500 text-white'
                  : 'bg-teal-800/70 text-teal-100 hover:bg-teal-800'
              }`}
            >
              Benar ({evaluation.correctCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter('wrong')}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                filter === 'wrong'
                  ? 'bg-rose-500 text-white'
                  : 'bg-teal-800/70 text-teal-100 hover:bg-teal-800'
              }`}
            >
              Salah ({evaluation.wrongCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter('unanswered')}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                filter === 'unanswered'
                  ? 'bg-slate-200 text-slate-900'
                  : 'bg-teal-800/70 text-teal-100 hover:bg-teal-800'
              }`}
            >
              Tidak Dijawab ({evaluation.unansweredCount})
            </button>
          </div>
        </div>

        {/* TOP Confirmation Panel for Reset */}
        {confirmReset && (
          <div className="bg-rose-50 text-slate-900 border-t border-b border-rose-300">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-start gap-2 text-xs sm:text-sm text-rose-900">
                <AlertTriangle className="w-4 h-4 shrink-0 text-rose-700 mt-0.5" aria-hidden="true" />
                <p>
                  Apakah Anda yakin ingin menghapus hasil latihan <strong>{session.studentName}</strong> dan memulai ulang dari awal?
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onConfirmReset}
                  className="min-h-[40px] px-4 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  YA, RESET PROGRESS
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[40px] px-4 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer whitespace-nowrap"
                >
                  BATAL
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TOP Quick Jump Drawer */}
        {showJumpDrawer && (
          <div className="bg-white text-slate-900 border-t border-slate-200 max-h-[60vh] overflow-y-auto">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-bold text-slate-800">
                  Lompat ke Pembahasan Soal (1–40)
                </p>
                <button
                  type="button"
                  onClick={() => setShowJumpDrawer(false)}
                  aria-label="Tutup daftar soal"
                  className="min-h-[34px] min-w-[34px] rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
                {questions.map((q) => {
                  const chosen = session.answers[q.number];
                  const isCorrect = chosen === q.correctOption;
                  const cls = !chosen
                    ? 'bg-slate-100 text-slate-700 border border-slate-300'
                    : isCorrect
                      ? 'bg-emerald-600 text-white'
                      : 'bg-rose-600 text-white';
                  return (
                    <button
                      key={q.number}
                      type="button"
                      onClick={() => handleJumpToQuestion(q.number)}
                      className={`min-h-[38px] rounded-lg text-xs font-bold tabular-nums cursor-pointer ${cls}`}
                    >
                      {q.number}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="max-w-5xl mx-auto px-3 sm:px-6 py-6 space-y-6">
        {/* Evaluation Summary Scorecard */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-6 border-b border-slate-100">
            <div>
              <p className="text-xs font-bold tracking-wide text-teal-800 uppercase">
                SMPS PUTERA BATAM · LAPORAN HASIL EVALUASI MANDIRI
              </p>
              <h1 className="mt-1 text-xl sm:text-2xl font-bold text-slate-900">
                {session.studentName} — Kelas {session.studentClass}
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-500 inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
                <span>Waktu pengerjaan: {formatDuration(evaluation.elapsedSeconds)}</span>
              </p>
            </div>

            <div className="flex items-center gap-4 rounded-2xl bg-teal-50 border border-teal-200 px-5 py-4">
              <Award className="w-9 h-9 text-teal-700 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-teal-800 uppercase">Nilai Akhir</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-bold text-teal-900 tabular-nums">
                    {evaluation.score}
                  </span>
                  <span className="text-sm font-semibold text-teal-700">/ 100</span>
                </div>
                <p className={`text-xs font-bold ${scorePredicate.color}`}>
                  {scorePredicate.label} · Keberhasilan {evaluation.percentage}%
                </p>
              </div>
            </div>
          </div>

          {/* 4 Metric Blocks */}
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
              <p className="text-xs text-slate-500 font-medium">Jumlah Soal</p>
              <p className="mt-1 text-xl font-bold text-slate-900 tabular-nums">
                {evaluation.totalQuestions}
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5">
              <p className="text-xs text-emerald-800 font-medium inline-flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Jawaban Benar</span>
              </p>
              <p className="mt-1 text-xl font-bold text-emerald-800 tabular-nums">
                {evaluation.correctCount}
              </p>
            </div>
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-3.5">
              <p className="text-xs text-rose-800 font-medium inline-flex items-center gap-1">
                <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Jawaban Salah</span>
              </p>
              <p className="mt-1 text-xl font-bold text-rose-800 tabular-nums">
                {evaluation.wrongCount}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
              <p className="text-xs text-slate-600 font-medium inline-flex items-center gap-1">
                <MinusCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Tidak Dijawab</span>
              </p>
              <p className="mt-1 text-xl font-bold text-slate-700 tabular-nums">
                {evaluation.unansweredCount}
              </p>
            </div>
          </div>

          {/* Topic Breakdown Analysis */}
          <div className="mt-6 pt-5 border-t border-slate-100">
            <h2 className="text-sm font-bold text-slate-900">
              Analisis Penguasaan Berdasarkan Kelompok Materi
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Dihitung berdasarkan jawaban aktual Anda pada masing-masing kelompok indikator.
            </p>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {evaluation.topicBreakdowns.map((tb) => (
                <div
                  key={tb.topicId}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold text-teal-800">{tb.sectionLabel}</p>
                      <h3 className="text-sm font-bold text-slate-900">{tb.title}</h3>
                    </div>
                    <span className="text-base font-bold text-teal-900 tabular-nums">
                      {tb.percentage}%
                    </span>
                  </div>
                  <div className="mt-2.5 h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full bg-teal-700 rounded-full transition-all"
                      style={{ width: `${tb.percentage}%` }}
                    />
                  </div>
                  <p className="mt-2 text-xs text-slate-600 tabular-nums">
                    Benar <strong className="text-emerald-700">{tb.correct}</strong> · Salah{' '}
                    <strong className="text-rose-700">{tb.wrong}</strong> · Kosong{' '}
                    <strong>{tb.unanswered}</strong> (Total {tb.total} soal)
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Per-Question Review & Independent Explanation Toggle */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Tinjauan Soal & Pembahasan Mendalam ({filteredQuestions.length} Soal)
            </h2>
          </div>

          {filteredQuestions.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
              Tidak ada soal pada kategori filter ini.
            </div>
          ) : (
            filteredQuestions.map((q) => {
              const chosen = session.answers[q.number];
              const isCorrect = chosen === q.correctOption;
              const isUnanswered = !chosen;
              const isOpen = Boolean(openExplanations[q.number]);
              const topicMeta = TOPICS.find((t) => t.id === q.topicId);

              const statusLabel = isUnanswered
                ? 'Tidak Dijawab'
                : isCorrect
                  ? 'Benar'
                  : 'Salah';

              const statusClass = isUnanswered
                ? 'text-slate-600 bg-slate-100 border-slate-200'
                : isCorrect
                  ? 'text-emerald-800 bg-emerald-50 border-emerald-200'
                  : 'text-rose-800 bg-rose-50 border-rose-200';

              return (
                <article
                  key={q.number}
                  id={`review-q-${q.number}`}
                  className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 space-y-4"
                >
                  {/* Card TOP Action & Status Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-slate-100">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-bold text-teal-800">
                          Nomor {q.number} · {topicMeta?.sectionLabel} ({q.topicTitle})
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{q.difficulty}</span>
                        <span aria-hidden="true">·</span>
                        <span className={`font-bold px-2 py-0.5 rounded border ${statusClass}`}>
                          {statusLabel}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600">
                        <strong>Indikator:</strong> {q.indicator}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleExplanation(q.number)}
                      aria-expanded={isOpen}
                      className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-teal-900 text-white hover:bg-teal-800'
                          : 'bg-teal-50 text-teal-900 border border-teal-300 hover:bg-teal-100'
                      }`}
                    >
                      <span>{isOpen ? 'TUTUP PEMBAHASAN' : 'LIHAT PEMBAHASAN'}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {/* MR JO Audio Bar at top of review card */}
                  <MrJoAudioBar question={q} allowExplanationAudio={true} />

                  {/* Stimulus & Diagram */}
                  {q.stimulusText && (
                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-sm text-slate-800">
                      <MathText text={q.stimulusText} />
                    </div>
                  )}
                  {q.diagram && <MathDiagram spec={q.diagram} />}

                  {/* Question Text */}
                  <p className="text-sm sm:text-base font-semibold text-slate-900">
                    <MathText text={q.questionText} />
                  </p>

                  {/* Options Summary */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {OPTION_KEYS.map((opt) => {
                      const isKey = opt === q.correctOption;
                      const isStudentPick = opt === chosen;
                      let style = 'border-slate-200 bg-white text-slate-700';
                      let tag = '';
                      if (isKey) {
                        style = 'border-emerald-400 bg-emerald-50 text-emerald-950 font-semibold';
                        tag = isStudentPick ? 'Jawaban Anda (Benar)' : 'Kunci Jawaban';
                      } else if (isStudentPick) {
                        style = 'border-rose-300 bg-rose-50 text-rose-900';
                        tag = 'Jawaban Anda (Salah)';
                      }

                      return (
                        <div
                          key={opt}
                          className={`rounded-xl border px-3 py-2.5 text-xs sm:text-sm flex items-start gap-2.5 ${style}`}
                        >
                          <span className="font-bold shrink-0">{opt}.</span>
                          <div className="flex-1 min-w-0">
                            <MathText text={q.options[opt]} />
                            {tag && (
                              <p className="text-[11px] font-bold mt-1 opacity-90">{tag}</p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Independent Expandable Explanation */}
                  {isOpen && (
                    <ExplanationPanel
                      explanation={q.explanation}
                      correctOption={q.correctOption}
                    />
                  )}
                </article>
              );
            })
          )}
        </section>

        {/* Mandatory generous empty whitespace at bottom (ZERO active buttons here!) */}
        <div className="h-40 sm:h-52" aria-hidden="true" />
      </main>
    </div>
  );
};
