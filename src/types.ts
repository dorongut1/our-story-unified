// Unified Types - Combined and improved from all 3 projects

export interface PartnerResponse {
  partner1: string;
  partner2: string;
}

export type Track = 'quick' | 'recommended' | 'full';

export interface TrackConfig {
  id: Track;
  name: string;
  emoji: string;
  duration: string;
  stageCount: number;
  stages: GameStage[];
}

export interface GameState {
  currentStage: number;
  currentStageIndex: number; // Index within the selected track
  selectedTrack: Track | null;
  partner1Name: string;
  partner2Name: string;
  weddingDate: string;
  yearsMarried: number;
  photoUrl?: string;

  responses: {
    // Stage 1: Beginning
    stage1: {
      firstMeeting: PartnerResponse;
      firstNoticed: PartnerResponse;
      knewSerious: PartnerResponse;
      fellInLove: PartnerResponse;
    };

    // Stage 2: Trivia
    stage2: {
      score: number;
      totalQuestions: number;
    };

    // Stage 3: Priority Game
    priorityGame: {
      partner1Order: string[];
      partner2Guess: string[];
      attempts: number;
      customItems: string[];
    };

    // Stage 4: Moments
    stage3: {
      happiestMoment: PartnerResponse;
      biggestChallenge: PartnerResponse;
      funniestMemory: PartnerResponse;
      connectedMoment: PartnerResponse;
      learnedLesson: PartnerResponse;
    };

    // Stage 5: Charades Game
    charadesGame: {
      correctCount: number;
      totalRounds: number;
    };

    // Stage 6: Sentence Game
    sentenceGame: {
      matches: number;
      sentences: Array<{
        sentence: string;
        partner1: string;
        partner2: string;
      }>;
    };

    // Stage 7: Appreciation
    stage4: {
      loveTraits: { partner1: string[]; partner2: string[] };
      gratitude: PartnerResponse;
      admiredTrait: PartnerResponse;
    };

    // Stage 8: DateMatcher Game
    dateMatcherGame: {
      partner1Choices: string[];
      foundChoices: string[];
      penalties: number;
    };

    // Stage 9: Scenario Game
    scenarioGame: {
      matches: number;
      scenarios: Array<{
        scenario: string;
        partner1: string;
        partner2: string;
        matched: boolean;
      }>;
    };

    // Stage 10: Timeline Game
    timelineGame: {
      order: string[];
      completed: boolean;
    };

    // Stage 11: Dreams
    stage5: {
      fiveYearVision: PartnerResponse;
      sharedDream: string;
      yearGoal: string;
      messageToFuture: PartnerResponse;
    };

    // Stage 12: Gaze Moment
    gazeMoment: {
      completed: boolean;
    };

    // Stage 13: Promise
    stage6: {
      promise: PartnerResponse;
      improvement: PartnerResponse;
      message: PartnerResponse;
    };

    // Stage 14: Finale
    stage7: {
      foreverMessage: PartnerResponse;
    };
  };

  // Scoring
  totalScore: number;
  badges: string[];
}

export const GameStage = {
  Welcome: 0,
  Beginning: 1,
  Trivia: 2,
  PriorityGame: 3,
  Moments: 4,
  CharadesGame: 5,
  SentenceGame: 6,
  Appreciation: 7,
  DateMatcherGame: 8,
  ScenarioGame: 9,
  TimelineGame: 10,
  Dreams: 11,
  GazeMoment: 12,
  Promise: 13,
  Finale: 14
} as const;

export type GameStage = (typeof GameStage)[keyof typeof GameStage];

// Track definitions
export const TRACKS: Record<Track, TrackConfig> = {
  quick: {
    id: 'quick',
    name: 'מסלול מהיר',
    emoji: '🚀',
    duration: '~15 דקות',
    stageCount: 6,
    stages: [
      GameStage.Welcome,
      GameStage.Beginning,
      GameStage.PriorityGame,
      GameStage.SentenceGame,
      GameStage.Dreams,
      GameStage.Promise,
      GameStage.Finale
    ]
  },
  recommended: {
    id: 'recommended',
    name: 'מסלול מומלץ',
    emoji: '⭐',
    duration: '~30 דקות',
    stageCount: 10,
    stages: [
      GameStage.Welcome,
      GameStage.Beginning,
      GameStage.Trivia,
      GameStage.PriorityGame,
      GameStage.Moments,
      GameStage.CharadesGame,
      GameStage.SentenceGame,
      GameStage.ScenarioGame,
      GameStage.Dreams,
      GameStage.GazeMoment,
      GameStage.Promise,
      GameStage.Finale
    ]
  },
  full: {
    id: 'full',
    name: 'מסלול מלא',
    emoji: '💎',
    duration: '~45 דקות',
    stageCount: 15,
    stages: [
      GameStage.Welcome,
      GameStage.Beginning,
      GameStage.Trivia,
      GameStage.PriorityGame,
      GameStage.Moments,
      GameStage.CharadesGame,
      GameStage.SentenceGame,
      GameStage.Appreciation,
      GameStage.DateMatcherGame,
      GameStage.ScenarioGame,
      GameStage.TimelineGame,
      GameStage.Dreams,
      GameStage.GazeMoment,
      GameStage.Promise,
      GameStage.Finale
    ]
  }
};

// Stage props interface
export interface StageProps {
  state: GameState;
  updateState: (updates: Partial<GameState>) => void;
  updateResponses: (updates: Partial<GameState['responses']>) => void;
  nextStage: () => void;
  skipStage: () => void;
}

// Hint system types
export type HintType = 'word' | 'gesture' | 'eliminate' | 'context' | 'partial';

export interface HintConfig {
  maxHints: number;
  hintTypes: HintType[];
}

// Game component props
export interface GameProps {
  partner1Name: string;
  partner2Name: string;
  onComplete: (data: any) => void;
  onSkip: () => void;
}
