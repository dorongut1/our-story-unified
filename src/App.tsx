// App.tsx - Main application with stage routing
import React from 'react';
import { GameStage } from './types';
import { useGameState } from './hooks/useGameState';
import ProgressBar from './components/ProgressBar';

// Import stages
import WelcomeStage from './stages/WelcomeStage';
import BeginningStage from './stages/BeginningStage';
import TriviaStage from './stages/TriviaStage';
import MomentsStage from './stages/MomentsStage';
import AppreciationStage from './stages/AppreciationStage';
import DreamsStage from './stages/DreamsStage';
import GazeMomentStage from './stages/GazeMomentStage';
import PromiseStage from './stages/PromiseStage';
import FinaleStage from './stages/FinaleStage';

// Import games
import PriorityGame from './games/PriorityGame';
import CharadesGame from './games/CharadesGame';
import SentenceGame from './games/SentenceGame';
import ScenarioGame from './games/ScenarioGame';
import DateMatcherGame from './games/DateMatcherGame';
import TimelineGame from './games/TimelineGame';

const App: React.FC = () => {
  const {
    gameState,
    updateState,
    updateResponses,
    nextStage,
    skipStage,
    selectTrack,
    resetGame,
    calculateYearsMarried,
    getCurrentTrack
  } = useGameState();

  // Stage props for all components
  const stageProps = {
    state: gameState,
    updateState,
    updateResponses,
    nextStage,
    skipStage
  };

  const renderStage = () => {
    switch (gameState.currentStage) {
      case GameStage.Welcome:
        return (
          <WelcomeStage
            state={gameState}
            updateState={updateState}
            selectTrack={selectTrack}
            calculateYearsMarried={calculateYearsMarried}
          />
        );

      case GameStage.Beginning:
        return <BeginningStage {...stageProps} />;

      case GameStage.Trivia:
        return <TriviaStage {...stageProps} />;

      case GameStage.PriorityGame:
        return <PriorityGame {...stageProps} />;

      case GameStage.Moments:
        return <MomentsStage {...stageProps} />;

      case GameStage.CharadesGame:
        return <CharadesGame {...stageProps} />;

      case GameStage.SentenceGame:
        return <SentenceGame {...stageProps} />;

      case GameStage.Appreciation:
        return <AppreciationStage {...stageProps} />;

      case GameStage.DateMatcherGame:
        return <DateMatcherGame {...stageProps} />;

      case GameStage.ScenarioGame:
        return <ScenarioGame {...stageProps} />;

      case GameStage.TimelineGame:
        return <TimelineGame {...stageProps} />;

      case GameStage.Dreams:
        return <DreamsStage {...stageProps} />;

      case GameStage.GazeMoment:
        return <GazeMomentStage {...stageProps} />;

      case GameStage.Promise:
        return <PromiseStage {...stageProps} />;

      case GameStage.Finale:
        return <FinaleStage {...stageProps} />;

      default:
        return (
          <WelcomeStage
            state={gameState}
            updateState={updateState}
            selectTrack={selectTrack}
            calculateYearsMarried={calculateYearsMarried}
          />
        );
    }
  };

  const currentTrack = getCurrentTrack();

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-pink-50 to-white" dir="rtl">
      <main className="w-full max-w-2xl mx-auto px-4 py-8">
        {/* Progress bar - only show after track selection */}
        {gameState.selectedTrack && gameState.currentStage !== GameStage.Finale && (
          <ProgressBar
            currentStage={gameState.currentStageIndex}
            totalStages={currentTrack?.stages.length || 1}
            trackName={currentTrack?.name}
          />
        )}

        {/* Render current stage */}
        {renderStage()}

        {/* Reset button - only show during game (not welcome or finale) */}
        {gameState.selectedTrack &&
         gameState.currentStage !== GameStage.Welcome &&
         gameState.currentStage !== GameStage.Finale && (
          <div className="mt-8 text-center print:hidden">
            <button
              onClick={() => {
                if (confirm('האם אתם בטוחים שאתם רוצים להתחיל מחדש?')) {
                  resetGame();
                }
              }}
              className="text-rose-300 hover:text-rose-500 text-sm underline"
            >
              התחל משחק חדש
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full py-4 text-center text-rose-300 text-sm print:hidden">
        "הסיפור שלנו" - משחק זוגי ליום נישואין &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
};

export default App;
