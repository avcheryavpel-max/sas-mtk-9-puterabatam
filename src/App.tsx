import { useEffect, useMemo, useState } from 'react';
import { QUESTIONS } from './data/questions';
import { OptionKey, StudentClass, StudentSession } from './types/quiz';
import {
  clearSessionFromStorage,
  createNewSession,
  evaluateAnswers,
  loadSessionFromStorage,
  saveSessionToStorage,
} from './utils/quizLogic';
import { LoginScreen } from './components/LoginScreen';
import { TopExamToolbar } from './components/TopExamToolbar';
import { QuestionCard } from './components/QuestionCard';
import { ResultsScreen } from './components/ResultsScreen';

type AppView = 'login' | 'exam' | 'results';

export default function App() {
  const [storedSession, setStoredSession] = useState<StudentSession | null>(() =>
    loadSessionFromStorage()
  );
  const [view, setView] = useState<AppView>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        const existing = loadSessionFromStorage();
        if (existing) {
          return existing.isSubmitted ? 'results' : 'exam';
        }
        return 'exam';
      }
    }
    const existing = loadSessionFromStorage();
    if (existing && existing.isSubmitted) {
      return 'results';
    }
    return 'login';
  });

  // Ensure autostart=1 has an active session if none existed
  const [activeSession, setActiveSession] = useState<StudentSession | null>(() => {
    const existing = loadSessionFromStorage();
    if (existing) return existing;
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        const demo = createNewSession('Siswa Demo', 'IX A');
        saveSessionToStorage(demo);
        return demo;
      }
    }
    return null;
  });

  const [showGridDrawer, setShowGridDrawer] = useState(false);
  const [confirmMode, setConfirmMode] = useState<'none' | 'submit' | 'reset'>('none');

  // Persist activeSession changes cleanly
  useEffect(() => {
    if (activeSession) {
      saveSessionToStorage(activeSession);
      setStoredSession(activeSession);
    }
  }, [activeSession]);

  const handleStartNew = (name: string, studentClass: StudentClass) => {
    const fresh = createNewSession(name, studentClass);
    saveSessionToStorage(fresh);
    setActiveSession(fresh);
    setStoredSession(fresh);
    setShowGridDrawer(false);
    setConfirmMode('none');
    setView('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResume = () => {
    if (!storedSession) return;
    setActiveSession(storedSession);
    setShowGridDrawer(false);
    setConfirmMode('none');
    setView(storedSession.isSubmitted ? 'results' : 'exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetProgress = () => {
    clearSessionFromStorage();
    setActiveSession(null);
    setStoredSession(null);
    setShowGridDrawer(false);
    setConfirmMode('none');
    setView('login');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOption = (option: OptionKey) => {
    if (!activeSession || activeSession.isSubmitted) return;
    setActiveSession((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        answers: {
          ...prev.answers,
          [prev.currentQuestion]: option,
        },
      };
    });
  };

  const handleSelectQuestion = (num: number) => {
    if (!activeSession) return;
    const bounded = Math.max(1, Math.min(QUESTIONS.length, num));
    setActiveSession((prev) => (prev ? { ...prev, currentQuestion: bounded } : prev));
    setShowGridDrawer(false);
    setConfirmMode('none');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmSubmit = () => {
    if (!activeSession) return;
    const finalized: StudentSession = {
      ...activeSession,
      isSubmitted: true,
      submittedAt: Date.now(),
    };
    saveSessionToStorage(finalized);
    setActiveSession(finalized);
    setStoredSession(finalized);
    setShowGridDrawer(false);
    setConfirmMode('none');
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const evaluation = useMemo(() => {
    if (!activeSession || !activeSession.isSubmitted) return null;
    return evaluateAnswers(
      QUESTIONS,
      activeSession.answers,
      activeSession.startedAt,
      activeSession.submittedAt ?? Date.now()
    );
  }, [activeSession]);

  if (view === 'login' || !activeSession) {
    return (
      <LoginScreen
        existingSession={storedSession}
        totalQuestions={QUESTIONS.length}
        onStartNew={handleStartNew}
        onResume={handleResume}
        onConfirmResetExisting={handleResetProgress}
      />
    );
  }

  if (view === 'results' && activeSession.isSubmitted && evaluation) {
    return (
      <ResultsScreen
        session={activeSession}
        questions={QUESTIONS}
        evaluation={evaluation}
        onConfirmReset={handleResetProgress}
      />
    );
  }

  const currentQuestion =
    QUESTIONS.find((q) => q.number === activeSession.currentQuestion) || QUESTIONS[0];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-clip">
      <TopExamToolbar
        studentName={activeSession.studentName}
        studentClass={activeSession.studentClass}
        questions={QUESTIONS}
        currentQuestionNumber={currentQuestion.number}
        answers={activeSession.answers}
        showGridDrawer={showGridDrawer}
        confirmMode={confirmMode}
        onToggleGridDrawer={() => {
          setShowGridDrawer((v) => !v);
          setConfirmMode('none');
        }}
        onSelectQuestion={handleSelectQuestion}
        onPrev={() => handleSelectQuestion(currentQuestion.number - 1)}
        onNext={() => handleSelectQuestion(currentQuestion.number + 1)}
        onRequestSubmit={() => {
          setConfirmMode('submit');
          setShowGridDrawer(false);
        }}
        onConfirmSubmit={handleConfirmSubmit}
        onRequestReset={() => {
          setConfirmMode('reset');
          setShowGridDrawer(false);
        }}
        onConfirmReset={handleResetProgress}
        onCancelConfirm={() => setConfirmMode('none')}
      />

      <main className="max-w-4xl mx-auto px-3 sm:px-6 pt-5 sm:pt-7">
        <QuestionCard
          question={currentQuestion}
          selectedOption={activeSession.answers[currentQuestion.number]}
          onSelectOption={handleSelectOption}
        />

        {/* Mandatory generous empty space below content with ZERO active buttons */}
        <div className="h-44 sm:h-56" aria-hidden="true" />
      </main>
    </div>
  );
}
