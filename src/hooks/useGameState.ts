import { useState, useEffect, useCallback } from 'react';
import type { GameState, Track } from '../types';
import { TRACKS, GameStage } from '../types';

const STORAGE_KEY = 'our-story-game-state';

const createInitialState = (): GameState => ({
  currentStage: GameStage.Welcome,
  currentStageIndex: 0,
  selectedTrack: null,
  partner1Name: '',
  partner2Name: '',
  weddingDate: '',
  yearsMarried: 0,
  photoUrl: undefined,
  responses: {
    stage1: {
      firstMeeting: { partner1: '', partner2: '' },
      firstNoticed: { partner1: '', partner2: '' },
      knewSerious: { partner1: '', partner2: '' },
      fellInLove: { partner1: '', partner2: '' }
    },
    stage2: { score: 0, totalQuestions: 10 },
    priorityGame: { partner1Order: [], partner2Guess: [], attempts: 0, customItems: [] },
    stage3: {
      happiestMoment: { partner1: '', partner2: '' },
      biggestChallenge: { partner1: '', partner2: '' },
      funniestMemory: { partner1: '', partner2: '' },
      connectedMoment: { partner1: '', partner2: '' },
      learnedLesson: { partner1: '', partner2: '' }
    },
    charadesGame: { correctCount: 0, totalRounds: 3 },
    sentenceGame: { matches: 0, sentences: [] },
    stage4: {
      loveTraits: { partner1: [], partner2: [] },
      gratitude: { partner1: '', partner2: '' },
      admiredTrait: { partner1: '', partner2: '' }
    },
    dateMatcherGame: { partner1Choices: [], foundChoices: [], penalties: 0 },
    scenarioGame: { matches: 0, scenarios: [] },
    timelineGame: { order: [], completed: false },
    stage5: {
      fiveYearVision: { partner1: '', partner2: '' },
      sharedDream: '',
      yearGoal: '',
      messageToFuture: { partner1: '', partner2: '' }
    },
    gazeMoment: { completed: false },
    stage6: {
      promise: { partner1: '', partner2: '' },
      improvement: { partner1: '', partner2: '' },
      message: { partner1: '', partner2: '' }
    },
    stage7: { foreverMessage: { partner1: '', partner2: '' } }
  },
  totalScore: 0,
  badges: []
});

export function useGameState() {
  const [gameState, setGameState] = useState<GameState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Merge with initial state to ensure all fields exist
        return { ...createInitialState(), ...parsed };
      }
    } catch (e) {
      console.error('Error loading game state:', e);
    }
    return createInitialState();
  });

  // Save to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
    } catch (e) {
      console.error('Error saving game state:', e);
    }
  }, [gameState]);

  // Update state
  const updateState = useCallback((updates: Partial<GameState>) => {
    setGameState(prev => ({ ...prev, ...updates }));
  }, []);

  // Update responses
  const updateResponses = useCallback((updates: Partial<GameState['responses']>) => {
    setGameState(prev => ({
      ...prev,
      responses: { ...prev.responses, ...updates }
    }));
  }, []);

  // Go to next stage based on selected track
  const nextStage = useCallback(() => {
    setGameState(prev => {
      if (!prev.selectedTrack) return prev;

      const track = TRACKS[prev.selectedTrack];
      const nextIndex = prev.currentStageIndex + 1;

      if (nextIndex >= track.stages.length) {
        // Game complete
        return { ...prev, currentStage: GameStage.Finale, currentStageIndex: track.stages.length - 1 };
      }

      return {
        ...prev,
        currentStageIndex: nextIndex,
        currentStage: track.stages[nextIndex]
      };
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Skip current stage (same as next but can add logic for tracking skips)
  const skipStage = useCallback(() => {
    nextStage();
  }, [nextStage]);

  // Select track and start game
  const selectTrack = useCallback((track: Track) => {
    setGameState(prev => ({
      ...prev,
      selectedTrack: track,
      currentStageIndex: 1, // Skip welcome, go to first real stage
      currentStage: TRACKS[track].stages[1]
    }));
  }, []);

  // Reset game
  const resetGame = useCallback(() => {
    const initialState = createInitialState();
    setGameState(initialState);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  // Calculate years married
  const calculateYearsMarried = useCallback((dateStr: string) => {
    if (!dateStr) return 0;
    const wedding = new Date(dateStr);
    const now = new Date();
    let years = now.getFullYear() - wedding.getFullYear();
    const m = now.getMonth() - wedding.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < wedding.getDate())) {
      years--;
    }
    return Math.max(0, years);
  }, []);

  // Add badge
  const addBadge = useCallback((badge: string) => {
    setGameState(prev => ({
      ...prev,
      badges: prev.badges.includes(badge) ? prev.badges : [...prev.badges, badge]
    }));
  }, []);

  // Add score
  const addScore = useCallback((points: number) => {
    setGameState(prev => ({
      ...prev,
      totalScore: prev.totalScore + points
    }));
  }, []);

  // Get current track config
  const getCurrentTrack = useCallback(() => {
    if (!gameState.selectedTrack) return null;
    return TRACKS[gameState.selectedTrack];
  }, [gameState.selectedTrack]);

  // Get progress percentage
  const getProgress = useCallback(() => {
    const track = getCurrentTrack();
    if (!track) return 0;
    return Math.round((gameState.currentStageIndex / (track.stages.length - 1)) * 100);
  }, [gameState.currentStageIndex, getCurrentTrack]);

  return {
    gameState,
    updateState,
    updateResponses,
    nextStage,
    skipStage,
    selectTrack,
    resetGame,
    calculateYearsMarried,
    addBadge,
    addScore,
    getCurrentTrack,
    getProgress
  };
}
