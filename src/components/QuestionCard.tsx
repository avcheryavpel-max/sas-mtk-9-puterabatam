import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { OptionKey, QuizQuestion } from '../types/quiz';
import { TOPICS } from '../utils/quizLogic';
import { MathDiagram } from './MathDiagram';
import { MathText } from './MathText';
import { MrJoAudioBar } from './MrJoAudioBar';

interface QuestionCardProps {
  question: QuizQuestion;
  selectedOption?: OptionKey;
  onSelectOption: (option: OptionKey) => void;
}

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedOption,
  onSelectOption,
}) => {
  const topicMeta = TOPICS.find((t) => t.id === question.topicId);
  const difficultyColor =
    question.difficulty === 'Mudah'
      ? 'text-emerald-700'
      : question.difficulty === 'Sedang'
        ? 'text-teal-800'
        : 'text-amber-700';

  return (
    <article
      aria-label={`Soal nomor ${question.number}`}
      className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-7 space-y-5"
    >
      {/* Question Header Metadata (Clean unboxed typography) */}
      <div className="border-b border-slate-100 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
            <span className="text-teal-800 font-bold">
              {topicMeta?.sectionLabel}: {question.topicTitle.toUpperCase()}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Soal Nomor {question.number} dari 40</span>
            <span aria-hidden="true">·</span>
            <span className={difficultyColor}>Tingkat: {question.difficulty}</span>
          </div>
          {selectedOption ? (
            <span className="text-xs font-semibold text-teal-800 inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0" aria-hidden="true" />
              <span>Terjawab: {selectedOption}</span>
            </span>
          ) : (
            <span className="text-xs font-medium text-slate-400">Belum dijawab</span>
          )}
        </div>

        <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
          <strong className="text-slate-800">Indikator:</strong> {question.indicator}
        </p>
      </div>

      {/* MR JO Audio Controls placed at the TOP of question content */}
      <MrJoAudioBar question={question} allowExplanationAudio={false} />

      {/* Stimulus Text if present */}
      {question.stimulusText && (
        <div className="rounded-xl bg-slate-50 border border-slate-200/90 p-3.5 sm:p-4 text-sm sm:text-base text-slate-800 leading-relaxed">
          <MathText text={question.stimulusText} />
        </div>
      )}

      {/* Stimulus Table if present */}
      {question.stimulusTable && (
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-100 text-slate-700 font-semibold">
              <tr>
                {question.stimulusTable.headers.map((h, i) => (
                  <th key={i} className="px-3 py-2 border-b border-slate-200">
                    <MathText text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {question.stimulusTable.rows.map((row, rIdx) => (
                <tr key={rIdx} className="bg-white">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-2 text-slate-700 tabular-nums">
                      <MathText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Precision SVG Diagram if present */}
      {question.diagram && <MathDiagram spec={question.diagram} />}

      {/* Question Text */}
      <div className="text-base sm:text-lg font-medium text-slate-900 leading-relaxed">
        <MathText text={question.questionText} />
      </div>

      {/* 4 Answer Choices */}
      <div className="space-y-2.5 pt-1" role="group" aria-label={`Pilihan jawaban soal ${question.number}`}>
        {OPTION_KEYS.map((opt) => {
          const isSelected = selectedOption === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onSelectOption(opt)}
              aria-pressed={isSelected}
              aria-label={`Pilihan ${opt}: ${question.options[opt]}`}
              className={`w-full min-h-[52px] text-left rounded-xl border px-3.5 sm:px-4 py-3 flex items-center gap-3.5 transition-colors cursor-pointer ${
                isSelected
                  ? 'border-teal-700 bg-teal-50/90 text-slate-950 ring-1 ring-teal-700'
                  : 'border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 text-slate-800'
              }`}
            >
              <span
                className={`w-8 h-8 rounded-lg text-sm font-bold flex items-center justify-center shrink-0 transition-colors ${
                  isSelected
                    ? 'bg-teal-700 text-white'
                    : 'bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                {opt}
              </span>
              <span className="flex-1 text-sm sm:text-base font-medium min-w-0">
                <MathText text={question.options[opt]} />
              </span>
            </button>
          );
        })}
      </div>
    </article>
  );
};
