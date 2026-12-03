export type TopicId = 'persamaan_kuadrat' | 'bangun_ruang' | 'translasi' | 'pencerminan';

export type Difficulty = 'Mudah' | 'Sedang' | 'Sulit';

export type OptionKey = 'A' | 'B' | 'C' | 'D';

export type StudentClass = 'IX A' | 'IX B' | 'IX C' | 'IX D';

export interface TopicMeta {
  id: TopicId;
  sectionLabel: string;
  title: string;
  rangeStart: number;
  rangeEnd: number;
}

export type DiagramSpec =
  | {
      type: 'parabola';
      title: string;
      caption?: string;
      a: number;
      b: number;
      c: number;
      xMin: number;
      xMax: number;
      yMin: number;
      yMax: number;
      highlightPoints?: Array<{ x: number; y: number; label: string }>;
      xLabel?: string;
      yLabel?: string;
    }
  | {
      type: 'garden_rect';
      title: string;
      lengthLabel: string;
      widthLabel: string;
      areaLabel: string;
    }
  | {
      type: 'balok';
      title: string;
      pLabel: string;
      lLabel: string;
      tLabel: string;
      showDiagonalRuang?: boolean;
      vertexLabels?: boolean;
    }
  | {
      type: 'kubus';
      title: string;
      sLabel: string;
      showDiagonalRuang?: boolean;
      vertexLabels?: boolean;
    }
  | {
      type: 'jaring_balok_options';
      title: string;
      caption: string;
    }
  | {
      type: 'jaring_kubus_numbered';
      title: string;
      caption: string;
      shadedFace: number;
    }
  | {
      type: 'limas';
      title: string;
      baseSideLabel: string;
      heightLabel: string;
    }
  | {
      type: 'prisma_segitiga';
      title: string;
      aLabel: string;
      bLabel: string;
      cLabel: string;
      heightLabel: string;
    }
  | {
      type: 'tabung';
      title: string;
      radiusLabel: string;
      heightLabel: string;
      isDiameter?: boolean;
    }
  | {
      type: 'kerucut';
      title: string;
      radiusLabel: string;
      heightLabel: string;
      slantLabel?: string;
    }
  | {
      type: 'bola';
      title: string;
      radiusLabel: string;
      isDiameter?: boolean;
    }
  | {
      type: 'gabungan_tabung_kerucut';
      title: string;
      radiusLabel: string;
      cylHeightLabel: string;
      coneHeightLabel: string;
    }
  | {
      type: 'kartesius_translasi';
      title: string;
      caption?: string;
      xMin: number;
      xMax: number;
      yMin: number;
      yMax: number;
      points: Array<{ x: number; y: number; label: string; color?: string }>;
      arrows?: Array<{ from: { x: number; y: number }; to: { x: number; y: number }; label?: string }>;
      polygon?: Array<{ x: number; y: number }>;
      polygonImage?: Array<{ x: number; y: number }>;
    }
  | {
      type: 'kartesius_refleksi';
      title: string;
      caption?: string;
      axis: 'x' | 'y';
      xMin: number;
      xMax: number;
      yMin: number;
      yMax: number;
      points: Array<{ x: number; y: number; label: string; color?: string }>;
      polygon?: Array<{ x: number; y: number }>;
      polygonImage?: Array<{ x: number; y: number }>;
    };

export interface ExplanationParts {
  A_konsepDasar: string;
  B_teoriSingkat: string;
  C_rumusUtama: string;
  D_diketahui: string;
  E_ditanya: string;
  F_penyelesaian: string[];
  G_pemeriksaan: string;
  H_kesimpulan: string;
  I_mengapaOpsiLainSalah: Record<OptionKey, string>;
  J_highlightRumus: string;
}

export interface QuizQuestion {
  number: number;
  topicId: TopicId;
  topicTitle: string;
  indicator: string;
  difficulty: Difficulty;
  stimulusText?: string;
  stimulusTable?: {
    headers: string[];
    rows: string[][];
  };
  diagram?: DiagramSpec;
  questionText: string;
  options: Record<OptionKey, string>;
  correctOption: OptionKey;
  explanation: ExplanationParts;
}

export interface StudentSession {
  studentName: string;
  studentClass: StudentClass;
  answers: Record<number, OptionKey>;
  currentQuestion: number;
  startedAt: number;
  submittedAt: number | null;
  isSubmitted: boolean;
}

export interface TopicBreakdown {
  topicId: TopicId;
  sectionLabel: string;
  title: string;
  total: number;
  correct: number;
  wrong: number;
  unanswered: number;
  percentage: number;
}

export interface EvaluationResult {
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  score: number;
  percentage: number;
  elapsedSeconds: number;
  topicBreakdowns: TopicBreakdown[];
}
