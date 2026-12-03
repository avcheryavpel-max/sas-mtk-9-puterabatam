import { QuizQuestion } from '../types/quiz';

export function mathTextToSpeech(text: string): string {
  let out = text;

  // Replace column vector \vec{a}{b}
  out = out.replace(/\\vec\{([^}]*)\}\{([^}]*)\}/g, ' komponen x $1 dan komponen y $2 ');
  // Replace fractions \frac{a}{b}
  out = out.replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, ' $1 per $2 ');
  // Replace cube root \sqrt[3]{x}
  out = out.replace(/\\sqrt\[3\]\{([^}]*)\}/g, ' akar pangkat tiga dari $1 ');
  // Replace square root \sqrt{x}
  out = out.replace(/\\sqrt\{([^}]*)\}/g, ' akar kuadrat dari $1 ');
  // Replace \xrightarrow{label}
  out = out.replace(/\\xrightarrow\{([^}]*)\}/g, ' menghasilkan melalui $1 ');
  // Replace \text{...}
  out = out.replace(/\\text\{([^}]*)\}/g, '$1');

  // Superscripts and units
  out = out
    .replace(/cm\^3/g, 'sentimeter kubik')
    .replace(/cm\^2/g, 'sentimeter persegi')
    .replace(/m\^2/g, 'meter persegi')
    .replace(/\^2/g, ' kuadrat')
    .replace(/\^3/g, ' pangkat tiga')
    .replace(/\^\{([^}]*)\}/g, ' pangkat $1 ')
    .replace(/_\{([^}]*)\}/g, ' $1 ')
    .replace(/_1/g, ' satu')
    .replace(/_2/g, ' dua')
    .replace(/_3/g, ' tiga')
    .replace(/_4/g, ' empat');

  // Symbols
  out = out
    .replace(/\\leftrightarrow|\\Leftrightarrow/g, ' berhadapan dengan ')
    .replace(/\\Rightarrow/g, ' maka ')
    .replace(/\\to/g, ' menjadi ')
    .replace(/\\times|\\cdot/g, ' dikali ')
    .replace(/\\neq/g, ' tidak sama dengan ')
    .replace(/\\approx/g, ' kira-kira sama dengan ')
    .replace(/\\cong/g, ' kongruen dengan ')
    .replace(/\\perp/g, ' tegak lurus ')
    .replace(/\\pi/g, ' pi ')
    .replace(/\\pm/g, ' plus minus ')
    .replace(/\\le/g, ' kurang dari atau sama dengan ')
    .replace(/\\ge/g, ' lebih dari atau sama dengan ')
    .replace(/\\quad|\\,|\\;/g, ' ')
    .replace(/=/g, ' sama dengan ')
    .replace(/</g, ' kurang dari ')
    .replace(/>/g, ' lebih dari ')
    .replace(/\.\.\.\./g, ' titik-titik ')
    .replace(/\n+/g, '. ');

  return out.replace(/\s+/g, ' ').trim();
}

export function buildQuestionSpeechText(q: QuizQuestion): string {
  const parts: string[] = [
    `Halo, saya Mr Jo, panduan suara matematika Anda.`,
    `Soal nomor ${q.number}. Materi ${q.topicTitle}. Indikator: ${q.indicator}.`,
  ];
  if (q.stimulusText) {
    parts.push(`Informasi soal: ${mathTextToSpeech(q.stimulusText)}.`);
  }
  parts.push(`Pertanyaan: ${mathTextToSpeech(q.questionText)}`);
  parts.push(
    `Pilihan jawaban: A, ${mathTextToSpeech(q.options.A)}. B, ${mathTextToSpeech(q.options.B)}. C, ${mathTextToSpeech(q.options.C)}. D, ${mathTextToSpeech(q.options.D)}.`
  );
  return parts.join(' ');
}

export function buildExplanationSpeechText(q: QuizQuestion): string {
  const e = q.explanation;
  const parts: string[] = [
    `Pembahasan soal nomor ${q.number} bersama Mr Jo.`,
    `A. Konsep dasar: ${mathTextToSpeech(e.A_konsepDasar)}`,
    `B. Teori singkat: ${mathTextToSpeech(e.B_teoriSingkat)}`,
    `C. Rumus utama: ${mathTextToSpeech(e.C_rumusUtama)}`,
    `D. Diketahui: ${mathTextToSpeech(e.D_diketahui)}`,
    `E. Ditanya: ${mathTextToSpeech(e.E_ditanya)}`,
    `F. Penyelesaian langkah demi langkah: ${e.F_penyelesaian.map((step, i) => `Langkah ${i + 1}: ${mathTextToSpeech(step)}`).join(' ')}`,
    `G. Pemeriksaan jawaban: ${mathTextToSpeech(e.G_pemeriksaan)}`,
    `H. Kesimpulan: ${mathTextToSpeech(e.H_kesimpulan)}`,
    `J. Pengingat rumus: ${mathTextToSpeech(e.J_highlightRumus)}`,
  ];
  return parts.join(' ');
}

export type SpeechStatus = 'idle' | 'speaking' | 'paused';

export interface VoiceAvailability {
  supported: boolean;
  hasIndonesianVoice: boolean;
  voiceName: string | null;
}

export function pickIndonesianVoice(): {
  voice: SpeechSynthesisVoice | null;
  availability: VoiceAvailability;
} {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return {
      voice: null,
      availability: { supported: false, hasIndonesianVoice: false, voiceName: null },
    };
  }

  const voices = window.speechSynthesis.getVoices();
  const idVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('id'));
  if (idVoices.length > 0) {
    // Prefer male Indonesian voices if available
    const maleHint = idVoices.find((v) =>
      /ardi|andika|male|pria|laki/i.test(v.name)
    );
    const chosen = maleHint || idVoices[0];
    return {
      voice: chosen,
      availability: {
        supported: true,
        hasIndonesianVoice: true,
        voiceName: chosen.name,
      },
    };
  }

  const fallback = voices.find((v) => /en|ms/i.test(v.lang)) || voices[0] || null;
  return {
    voice: fallback,
    availability: {
      supported: true,
      hasIndonesianVoice: false,
      voiceName: fallback ? fallback.name : null,
    },
  };
}

function splitIntoChunks(text: string, maxLen = 190): string[] {
  const sentences = text.split(/(?<=[.!?])\s+/);
  const chunks: string[] = [];
  let current = '';

  for (const s of sentences) {
    if ((current + ' ' + s).trim().length <= maxLen) {
      current = (current + ' ' + s).trim();
    } else {
      if (current) chunks.push(current);
      if (s.length <= maxLen) {
        current = s;
      } else {
        // Hard split long sentence by commas or words
        const words = s.split(' ');
        let wBuf = '';
        for (const w of words) {
          if ((wBuf + ' ' + w).trim().length <= maxLen) {
            wBuf = (wBuf + ' ' + w).trim();
          } else {
            if (wBuf) chunks.push(wBuf);
            wBuf = w;
          }
        }
        current = wBuf;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

export class MrJoSpeechController {
  private sessionToken = 0;

  stop(): void {
    this.sessionToken += 1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  pause(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.pause();
    }
  }

  resume(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.resume();
    }
  }

  speak(
    text: string,
    onStateChange: (status: SpeechStatus) => void
  ): VoiceAvailability {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      onStateChange('idle');
      return { supported: false, hasIndonesianVoice: false, voiceName: null };
    }

    this.stop();
    const myToken = this.sessionToken;
    const { voice, availability } = pickIndonesianVoice();
    const chunks = splitIntoChunks(text);

    if (chunks.length === 0) {
      onStateChange('idle');
      return availability;
    }

    onStateChange('speaking');

    const speakChunk = (index: number) => {
      if (myToken !== this.sessionToken) return;
      if (index >= chunks.length) {
        onStateChange('idle');
        return;
      }
      const utter = new SpeechSynthesisUtterance(chunks[index]);
      utter.lang = availability.hasIndonesianVoice ? 'id-ID' : voice?.lang || 'id-ID';
      if (voice) utter.voice = voice;
      // Calm, steady adult teacher pacing & lower pitch
      utter.rate = 0.94;
      utter.pitch = 0.88;

      utter.onend = () => {
        if (myToken !== this.sessionToken) return;
        speakChunk(index + 1);
      };
      utter.onerror = () => {
        if (myToken !== this.sessionToken) return;
        onStateChange('idle');
      };

      window.speechSynthesis.speak(utter);
    };

    speakChunk(0);
    return availability;
  }
}
