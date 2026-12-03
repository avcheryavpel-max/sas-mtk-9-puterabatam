import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Grid,
  Send,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  X,
} from 'lucide-react';
import { OptionKey, QuizQuestion, StudentClass } from '../types/quiz';
import { countAnswered, TOPICS } from '../utils/quizLogic';

interface TopExamToolbarProps {
  studentName: string;
  studentClass: StudentClass;
  questions: QuizQuestion[];
  currentQuestionNumber: number;
  answers: Record<number, OptionKey>;
  showGridDrawer: boolean;
  confirmMode: 'none' | 'submit' | 'reset';
  onToggleGridDrawer: () => void;
  onSelectQuestion: (num: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onRequestSubmit: () => void;
  onConfirmSubmit: () => void;
  onRequestReset: () => void;
  onConfirmReset: () => void;
  onCancelConfirm: () => void;
}

export const TopExamToolbar: React.FC<TopExamToolbarProps> = ({
  studentName,
  studentClass,
  questions,
  currentQuestionNumber,
  answers,
  showGridDrawer,
  confirmMode,
  onToggleGridDrawer,
  onSelectQuestion,
  onPrev,
  onNext,
  onRequestSubmit,
  onConfirmSubmit,
  onRequestReset,
  onConfirmReset,
  onCancelConfirm,
}) => {
  const total = questions.length;
  const { answered, unanswered } = countAnswered(answers, total);
  const currentTopic = TOPICS.find(
    (t) => currentQuestionNumber >= t.rangeStart && currentQuestionNumber <= t.rangeEnd
  );

  return (
    <header className="sticky top-0 z-40 bg-teal-900 text-white border-b border-teal-800 shadow-sm">
      <div className="max-w-5xl mx-auto px-3 sm:px-6">
        {/* Row 1: Identity + Primary Submit/Reset */}
        <div className="py-2 flex items-center justify-between gap-2 border-b border-teal-800/80">
          <div className="min-w-0 flex items-center gap-2 sm:gap-3">
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs text-teal-100 font-medium truncate">
                <span className="hidden sm:inline text-teal-300">SMPS PUTERA BATAM · </span>
                <span className="text-white font-bold">{studentName}</span>{' '}
                <span className="text-teal-200">({studentClass})</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <span className="hidden md:inline-block text-xs text-teal-100 tabular-nums mr-1">
              Terjawab {answered}/{total}
            </span>
            <button
              type="button"
              onClick={onRequestReset}
              className="min-h-[36px] px-2.5 py-1.5 rounded-lg text-xs font-semibold text-teal-100 hover:bg-teal-800 border border-teal-700 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
              title="Reset Progress"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Reset</span>
            </button>
            <button
              type="button"
              onClick={onRequestSubmit}
              className="min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors"
            >
              <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>KUMPULKAN JAWABAN</span>
            </button>
          </div>
        </div>

        {/* Row 2: Question Navigation Controls (ALL AT TOP!) */}
        <div className="py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onPrev}
              disabled={currentQuestionNumber <= 1}
              className="min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold bg-teal-800 hover:bg-teal-700 text-white disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Sebelumnya</span>
            </button>

            <button
              type="button"
              onClick={onToggleGridDrawer}
              aria-expanded={showGridDrawer}
              className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors ${
                showGridDrawer
                  ? 'bg-white text-teal-900'
                  : 'bg-teal-950/60 hover:bg-teal-800 text-white border border-teal-700'
              }`}
            >
              <Grid className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">
                Soal {currentQuestionNumber}/{total}
              </span>
            </button>

            <button
              type="button"
              onClick={onNext}
              disabled={currentQuestionNumber >= total}
              className="min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold bg-teal-800 hover:bg-teal-700 text-white disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <span className="hidden sm:inline">Selanjutnya</span>
              <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          {/* Topic Group Quick Jump (Horizontal scroll on small screens) */}
          <nav
            aria-label="Navigasi kelompok materi"
            className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5 min-w-0"
          >
            {TOPICS.map((topic) => {
              const isActive = currentTopic?.id === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => onSelectQuestion(topic.rangeStart)}
                  className={`min-h-[34px] px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-teal-600 text-white'
                      : 'text-teal-200 hover:bg-teal-800 hover:text-white'
                  }`}
                >
                  {topic.sectionLabel} ({topic.rangeStart}–{topic.rangeEnd})
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* TOP Confirmation Panel for Submit */}
      {confirmMode === 'submit' && (
        <div className="bg-amber-50 text-slate-900 border-t border-b border-amber-300">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-bold text-amber-900">
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                  <span>Konfirmasi Pengumpulan Jawaban</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 tabular-nums">
                  Sudah dijawab: <strong className="text-teal-800">{answered} soal</strong> · Belum dijawab:{' '}
                  <strong className={unanswered > 0 ? 'text-rose-700' : 'text-slate-900'}>
                    {unanswered} soal
                  </strong>
                  . Apakah Anda yakin ingin mengumpulkan jawaban sekarang? Setelah dikumpulkan, jawaban akan dikunci dan nilai dihitung.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onConfirmSubmit}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>YA, KUMPULKAN</span>
                </button>
                <button
                  type="button"
                  onClick={onCancelConfirm}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap"
                >
                  BATAL
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TOP Confirmation Panel for Reset */}
      {confirmMode === 'reset' && (
        <div className="bg-rose-50 text-slate-900 border-t border-b border-rose-300">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-bold text-rose-900">
                  <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0" aria-hidden="true" />
                  <span>Konfirmasi Reset Progress Latihan</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700">
                  Tindakan ini hanya menghapus data latihan siswa <strong>{studentName}</strong> di browser ini dan mengembalikan ke halaman awal. Data lain di browser tidak dihapus.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onConfirmReset}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap"
                >
                  YA, RESET PROGRESS
                </button>
                <button
                  type="button"
                  onClick={onCancelConfirm}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap"
                >
                  BATAL
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TOP Expandable 1-40 Question Number Drawer */}
      {showGridDrawer && (
        <div className="bg-white text-slate-900 border-t border-slate-200 max-h-[65vh] overflow-y-auto">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                <span className="font-bold text-slate-900">Navigasi Nomor Soal (1–40)</span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-teal-700 inline-block" aria-hidden="true" />
                  Sudah dijawab ({answered})
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-slate-100 border border-slate-300 inline-block" aria-hidden="true" />
                  Belum dijawab ({unanswered})
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-3 h-3 rounded ring-2 ring-amber-500 bg-white inline-block" aria-hidden="true" />
                  Sedang dibuka
                </span>
              </div>
              <button
                type="button"
                onClick={onToggleGridDrawer}
                aria-label="Tutup daftar nomor soal"
                className="min-h-[36px] min-w-[36px] rounded-lg border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              {TOPICS.map((topic) => {
                const nums = questions.filter(
                  (q) => q.number >= topic.rangeStart && q.number <= topic.rangeEnd
                );
                return (
                  <div key={topic.id}>
                    <p className="text-xs font-bold text-teal-800 mb-2">
                      {topic.sectionLabel}: {topic.title.toUpperCase()} (No. {topic.rangeStart}–{topic.rangeEnd})
                    </p>
                    <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-1.5">
                      {nums.map((q) => {
                        const isAnswered = Boolean(answers[q.number]);
                        const isCurrent = q.number === currentQuestionNumber;
                        return (
                          <button
                            key={q.number}
                            type="button"
                            onClick={() => onSelectQuestion(q.number)}
                            aria-label={`Soal nomor ${q.number}, ${isAnswered ? 'sudah dijawab' : 'belum dijawab'}`}
                            className={`min-h-[40px] rounded-lg text-xs font-bold tabular-nums transition-colors cursor-pointer flex items-center justify-center ${
                              isCurrent ? 'ring-2 ring-amber-500 ring-offset-1' : ''
                            } ${
                              isAnswered
                                ? 'bg-teal-700 text-white hover:bg-teal-800'
                                : 'bg-slate-100 text-slate-700 border border-slate-300 hover:bg-slate-200'
                            }`}
                          >
                            {q.number}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
