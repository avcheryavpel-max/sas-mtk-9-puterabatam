import React from 'react';
import { BookOpenCheck, Sparkles } from 'lucide-react';
import { ExplanationParts, OptionKey } from '../types/quiz';
import { MathText } from './MathText';

interface ExplanationPanelProps {
  explanation: ExplanationParts;
  correctOption: OptionKey;
}

const OPTIONS_ORDER: OptionKey[] = ['A', 'B', 'C', 'D'];

export const ExplanationPanel: React.FC<ExplanationPanelProps> = ({
  explanation,
  correctOption,
}) => {
  return (
    <div className="mt-4 rounded-2xl border border-teal-200 bg-white p-4 sm:p-6 space-y-5 text-sm text-slate-800">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2 text-teal-800 font-bold text-base">
          <BookOpenCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>Pembahasan Matematis Mendalam</span>
        </div>
        <span className="text-xs font-bold text-emerald-700">
          Kunci Jawaban: {correctOption}
        </span>
      </div>

      {/* A. KONSEP DASAR */}
      <div>
        <h4 className="text-xs font-bold tracking-wide text-teal-800 uppercase">
          A. Konsep Dasar
        </h4>
        <p className="mt-1 leading-relaxed text-slate-700">
          <MathText text={explanation.A_konsepDasar} />
        </p>
      </div>

      {/* B. TEORI SINGKAT */}
      <div>
        <h4 className="text-xs font-bold tracking-wide text-teal-800 uppercase">
          B. Teori Singkat
        </h4>
        <p className="mt-1 leading-relaxed text-slate-700">
          <MathText text={explanation.B_teoriSingkat} />
        </p>
      </div>

      {/* C. RUMUS UTAMA */}
      <div>
        <h4 className="text-xs font-bold tracking-wide text-teal-800 uppercase">
          C. Rumus Utama
        </h4>
        <div className="mt-1.5 rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 font-medium text-slate-900 overflow-x-auto">
          <MathText text={explanation.C_rumusUtama} />
        </div>
      </div>

      {/* D & E: DIKETAHUI & DITANYA */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-xl bg-slate-50/70 border border-slate-200/80 p-3.5">
          <h4 className="text-xs font-bold tracking-wide text-teal-800 uppercase">
            D. Diketahui
          </h4>
          <p className="mt-1 leading-relaxed text-slate-700">
            <MathText text={explanation.D_diketahui} />
          </p>
        </div>
        <div className="rounded-xl bg-slate-50/70 border border-slate-200/80 p-3.5">
          <h4 className="text-xs font-bold tracking-wide text-teal-800 uppercase">
            E. Ditanya
          </h4>
          <p className="mt-1 leading-relaxed text-slate-700">
            <MathText text={explanation.E_ditanya} />
          </p>
        </div>
      </div>

      {/* F. PENYELESAIAN */}
      <div>
        <h4 className="text-xs font-bold tracking-wide text-teal-800 uppercase">
          F. Penyelesaian Langkah demi Langkah
        </h4>
        <ol className="mt-2 space-y-2 list-decimal list-outside pl-5 text-slate-800">
          {explanation.F_penyelesaian.map((step, idx) => (
            <li key={idx} className="leading-relaxed pl-1">
              <MathText text={step} />
            </li>
          ))}
        </ol>
      </div>

      {/* G. PEMERIKSAAN JAWABAN */}
      <div>
        <h4 className="text-xs font-bold tracking-wide text-teal-800 uppercase">
          G. Pemeriksaan Jawaban
        </h4>
        <p className="mt-1 leading-relaxed text-slate-700">
          <MathText text={explanation.G_pemeriksaan} />
        </p>
      </div>

      {/* H. KESIMPULAN */}
      <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3">
        <h4 className="text-xs font-bold tracking-wide text-emerald-900 uppercase">
          H. Kesimpulan
        </h4>
        <p className="mt-1 font-semibold text-emerald-900">
          <MathText text={explanation.H_kesimpulan} />
        </p>
      </div>

      {/* I. MENGAPA OPSI LAIN SALAH? */}
      <div>
        <h4 className="text-xs font-bold tracking-wide text-teal-800 uppercase">
          I. Mengapa Opsi Lain Salah?
        </h4>
        <div className="mt-2 space-y-1.5">
          {OPTIONS_ORDER.map((opt) => {
            const isCorrect = opt === correctOption;
            return (
              <div
                key={opt}
                className={`rounded-lg px-3 py-2 text-xs sm:text-sm border ${
                  isCorrect
                    ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <strong className="mr-1.5">Opsi {opt}:</strong>
                <MathText text={explanation.I_mengapaOpsiLainSalah[opt]} />
              </div>
            );
          })}
        </div>
      </div>

      {/* J. HIGHLIGHT RUMUS */}
      <div className="rounded-xl bg-teal-900 text-white p-4">
        <div className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-teal-200 uppercase">
          <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>J. Highlight Rumus Penting</span>
        </div>
        <p className="mt-1.5 text-sm font-medium leading-relaxed text-teal-50">
          <MathText text={explanation.J_highlightRumus} />
        </p>
      </div>
    </div>
  );
};
