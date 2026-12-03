import React, { useEffect, useRef, useState } from 'react';
import { Volume2, Pause, Play, Square } from 'lucide-react';
import { QuizQuestion } from '../types/quiz';
import {
  buildExplanationSpeechText,
  buildQuestionSpeechText,
  MrJoSpeechController,
  pickIndonesianVoice,
  SpeechStatus,
  VoiceAvailability,
} from '../utils/speechNarrator';

interface MrJoAudioBarProps {
  question: QuizQuestion;
  allowExplanationAudio: boolean;
}

export const MrJoAudioBar: React.FC<MrJoAudioBarProps> = ({
  question,
  allowExplanationAudio,
}) => {
  const controllerRef = useRef<MrJoSpeechController | null>(null);
  if (!controllerRef.current) {
    controllerRef.current = new MrJoSpeechController();
  }

  const [status, setStatus] = useState<SpeechStatus>('idle');
  const [activeMode, setActiveMode] = useState<'soal' | 'pembahasan' | null>(null);
  const [voiceInfo, setVoiceInfo] = useState<VoiceAvailability>(() =>
    pickIndonesianVoice().availability
  );

  useEffect(() => {
    const updateVoices = () => {
      setVoiceInfo(pickIndonesianVoice().availability);
    };
    updateVoices();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.addEventListener('voiceschanged', updateVoices);
      return () => {
        window.speechSynthesis.removeEventListener('voiceschanged', updateVoices);
      };
    }
  }, []);

  // Stop speech cleanly whenever navigating to another question
  useEffect(() => {
    controllerRef.current?.stop();
    setStatus('idle');
    setActiveMode(null);
  }, [question.number]);

  useEffect(() => {
    return () => {
      controllerRef.current?.stop();
    };
  }, []);

  const handlePlayQuestion = () => {
    setActiveMode('soal');
    const info = controllerRef.current!.speak(buildQuestionSpeechText(question), (st) => {
      setStatus(st);
      if (st === 'idle') setActiveMode(null);
    });
    setVoiceInfo(info);
  };

  const handlePlayExplanation = () => {
    setActiveMode('pembahasan');
    const info = controllerRef.current!.speak(buildExplanationSpeechText(question), (st) => {
      setStatus(st);
      if (st === 'idle') setActiveMode(null);
    });
    setVoiceInfo(info);
  };

  const handlePause = () => {
    controllerRef.current?.pause();
    setStatus('paused');
  };

  const handleResume = () => {
    controllerRef.current?.resume();
    setStatus('speaking');
  };

  const handleStop = () => {
    controllerRef.current?.stop();
    setStatus('idle');
    setActiveMode(null);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-3.5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-teal-800 uppercase">
            <Volume2 className="w-4 h-4 shrink-0 text-teal-700" aria-hidden="true" />
            <span>MR JO – PANDUAN SUARA MATEMATIKA</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {voiceInfo.supported
              ? voiceInfo.hasIndonesianVoice
                ? `Suara sintetis perangkat (${voiceInfo.voiceName || 'id-ID'}).`
                : 'Suara sintetis id-ID tidak tersedia di peramban ini; memakai suara alternatif perangkat.'
              : 'Peramban Anda tidak mendukung Web Speech API.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!voiceInfo.supported}
            onClick={handlePlayQuestion}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap ${
              activeMode === 'soal' && status !== 'idle'
                ? 'bg-teal-700 text-white'
                : 'bg-white text-teal-800 border border-teal-200 hover:bg-teal-50'
            }`}
          >
            <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Dengarkan Soal</span>
          </button>

          {allowExplanationAudio && (
            <button
              type="button"
              disabled={!voiceInfo.supported}
              onClick={handlePlayExplanation}
              className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap ${
                activeMode === 'pembahasan' && status !== 'idle'
                  ? 'bg-teal-700 text-white'
                  : 'bg-white text-teal-800 border border-teal-200 hover:bg-teal-50'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Dengarkan Pembahasan</span>
            </button>
          )}

          {status === 'speaking' && (
            <button
              type="button"
              onClick={handlePause}
              className="min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Jeda</span>
            </button>
          )}

          {status === 'paused' && (
            <button
              type="button"
              onClick={handleResume}
              className="min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold bg-teal-600 text-white hover:bg-teal-700 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Lanjutkan</span>
            </button>
          )}

          {status !== 'idle' && (
            <button
              type="button"
              onClick={handleStop}
              className="min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Square className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Hentikan</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
