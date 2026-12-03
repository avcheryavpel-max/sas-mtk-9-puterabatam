import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Clock, FileText, GraduationCap, RotateCcw, ArrowRight, ShieldAlert } from 'lucide-react';
import { StudentClass, StudentSession } from '../types/quiz';
import { countAnswered, STUDENT_CLASSES, validateStudentInput } from '../utils/quizLogic';

interface LoginScreenProps {
  existingSession: StudentSession | null;
  totalQuestions: number;
  onStartNew: (name: string, studentClass: StudentClass) => void;
  onResume: () => void;
  onConfirmResetExisting: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  existingSession,
  totalQuestions,
  onStartNew,
  onResume,
  onConfirmResetExisting,
}) => {
  const [name, setName] = useState('');
  const [studentClass, setStudentClass] = useState<StudentClass | ''>('');
  const [error, setError] = useState<string | null>(null);
  const [showRestartConfirm, setShowRestartConfirm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateStudentInput(name, studentClass);
    if (!check.valid) {
      setError(check.error || 'Data siswa belum lengkap.');
      return;
    }
    setError(null);
    onStartNew(name, studentClass as StudentClass);
  };

  const progressStats = existingSession
    ? countAnswered(existingSession.answers, totalQuestions)
    : null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top School Identity Header */}
      <header className="bg-teal-900 text-white border-b border-teal-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-teal-700/80 border border-teal-600 flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5 text-teal-100" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-wider text-teal-200 uppercase truncate">
                SMPS PUTERA BATAM
              </p>
              <p className="text-sm font-semibold text-white truncate">
                Portal Asesmen Digital Matematika
              </p>
            </div>
          </div>
          <span className="text-xs font-medium text-teal-200 whitespace-nowrap shrink-0">
            TP 2026/2027 · Semester 1
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Assessment Overview */}
          <section className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 sm:p-7">
            <p className="text-xs font-semibold tracking-wide text-teal-700 uppercase">
              SMPS Putera Batam · Tahun Pelajaran 2026/2027 · Semester 1
            </p>
            <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 leading-tight [text-wrap:balance]">
              Latihan Sumatif Akhir Semester Matematika Kelas IX
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Media latihan dan evaluasi mandiri berbasis kisi-kisi resmi untuk mempersiapkan siswa kelas IX menghadapi Penilaian Sumatif Akhir Semester 1 secara terstruktur.
            </p>

            {/* Key Specifications */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-b border-slate-100 py-4">
              <div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <FileText className="w-3.5 h-3.5 text-teal-700 shrink-0" aria-hidden="true" />
                  <span>Jumlah Soal</span>
                </div>
                <p className="mt-1 text-base font-bold text-slate-900 tabular-nums">40 Soal</p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0" aria-hidden="true" />
                  <span>Bentuk Soal</span>
                </div>
                <p className="mt-1 text-base font-bold text-slate-900">Pilihan Ganda</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Clock className="w-3.5 h-3.5 text-teal-700 shrink-0" aria-hidden="true" />
                  <span>Opsi Jawaban</span>
                </div>
                <p className="mt-1 text-base font-bold text-slate-900">4 Pilihan (A, B, C, D)</p>
              </div>
            </div>

            {/* Topic Outline */}
            <div className="mt-5">
              <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
                <span>Cakupan Materi Sesuai Kisi-Kisi</span>
              </h2>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5">
                  <p className="text-xs font-semibold text-teal-800">BAGIAN I · Nomor 1–16</p>
                  <p className="font-semibold text-slate-800 mt-0.5">Persamaan Kuadrat</p>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5">
                  <p className="text-xs font-semibold text-teal-800">BAGIAN II · Nomor 17–30</p>
                  <p className="font-semibold text-slate-800 mt-0.5">Bangun Ruang</p>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5">
                  <p className="text-xs font-semibold text-teal-800">BAGIAN III · Nomor 31–36</p>
                  <p className="font-semibold text-slate-800 mt-0.5">Transformasi: Translasi</p>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5">
                  <p className="text-xs font-semibold text-teal-800">BAGIAN IV · Nomor 37–40</p>
                  <p className="font-semibold text-slate-800 mt-0.5">Transformasi: Pencerminan</p>
                </div>
              </div>
            </div>
          </section>

          {/* Right Column: Resume Card OR Student Login Form */}
          <section className="lg:col-span-5 space-y-5">
            {existingSession && !existingSession.isSubmitted && progressStats && (
              <div className="bg-white rounded-2xl border-2 border-teal-600 p-5 sm:p-6">
                <p className="text-xs font-bold tracking-wide text-teal-800 uppercase">
                  Sesi Latihan Tersimpan
                </p>
                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  Lanjutkan Pengerjaan Sebelumnya?
                </h2>
                <div className="mt-3 rounded-xl bg-teal-50/70 border border-teal-100 p-3.5 text-sm space-y-1">
                  <p className="text-slate-700">
                    Nama: <strong className="text-slate-900">{existingSession.studentName}</strong>
                  </p>
                  <p className="text-slate-700">
                    Kelas: <strong className="text-slate-900">{existingSession.studentClass}</strong>
                  </p>
                  <p className="text-slate-700 tabular-nums">
                    Progress:{' '}
                    <strong className="text-teal-800">
                      {progressStats.answered} dari {totalQuestions} soal terjawab
                    </strong>
                  </p>
                </div>

                {!showRestartConfirm ? (
                  <div className="mt-4 flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={onResume}
                      className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>LANJUTKAN LATIHAN</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowRestartConfirm(true)}
                      className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>MULAI ULANG</span>
                    </button>
                  </div>
                ) : (
                  <div className="mt-4 rounded-xl bg-amber-50 border border-amber-200 p-3.5">
                    <div className="flex items-start gap-2 text-xs text-amber-900">
                      <ShieldAlert className="w-4 h-4 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
                      <p>
                        Memulai ulang akan menghapus seluruh jawaban tersimpan milik{' '}
                        <strong>{existingSession.studentName}</strong> pada browser ini. Lanjutkan?
                      </p>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setShowRestartConfirm(false);
                          onConfirmResetExisting();
                        }}
                        className="min-h-[40px] px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
                      >
                        Ya, Hapus & Mulai Ulang
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowRestartConfirm(false)}
                        className="min-h-[40px] px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
                      >
                        Batal
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Login Form (Hidden only if user just wants to resume, or always accessible when no unsubmitted session) */}
            {(!existingSession || existingSession.isSubmitted) && (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6"
              >
                <h2 className="text-lg font-bold text-slate-900">Identitas Siswa</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Isi nama lengkap dan kelas sebelum memulai latihan soal. Tanpa kata sandi.
                </p>

                <div className="mt-4 space-y-4">
                  <div>
                    <label
                      htmlFor="student-name"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Nama Lengkap Siswa
                    </label>
                    <input
                      id="student-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="Contoh: Nadia Putri Pratama"
                      className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="student-class"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Kelas
                    </label>
                    <select
                      id="student-class"
                      value={studentClass}
                      onChange={(e) => {
                        setStudentClass(e.target.value as StudentClass);
                        if (error) setError(null);
                      }}
                      className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                      required
                    >
                      <option value="">-- Pilih Kelas --</option>
                      {STUDENT_CLASSES.map((cls) => (
                        <option key={cls} value={cls}>
                          {cls}
                        </option>
                      ))}
                    </select>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-medium text-rose-700"
                    >
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full min-h-[46px] px-5 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>MULAI LATIHAN</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-4 text-[11px] leading-relaxed text-slate-500 border-t border-slate-100 pt-3">
                  Catatan penyimpanan: Identitas dan progres jawaban disimpan secara lokal di browser dan perangkat yang sama (localStorage), bukan pada server.
                </p>
              </form>
            )}
          </section>
        </div>

        {/* Deliberate empty bottom breathing room */}
        <div className="h-24 sm:h-32" aria-hidden="true" />
      </main>
    </div>
  );
};
