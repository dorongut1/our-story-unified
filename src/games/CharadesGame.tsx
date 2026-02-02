// CharadesGame - Improved from Project 3 with decoys and hint system
import React, { useState, useMemo } from 'react';
import type { StageProps } from '../types';
import { QUOTES, CHARADES_EMOTIONS } from '../constants';
import QuoteCard from '../components/QuoteCard';
import StageWrapper from '../components/StageWrapper';
import HintSystem from '../components/HintSystem';

const CharadesGame: React.FC<StageProps> = ({
  state,
  updateResponses,
  nextStage,
  skipStage
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [step, setStep] = useState<'actor' | 'guess' | 'result' | 'complete'>('actor');
  const [correctCount, setCorrectCount] = useState(0);
  const [lastGuessCorrect, setLastGuessCorrect] = useState(false);
  const [actorPartner, setActorPartner] = useState<'partner1' | 'partner2'>('partner1');
  const [showHints, setShowHints] = useState(false);

  const totalRounds = Math.min(CHARADES_EMOTIONS.length, 6); // Limit to 6 rounds
  const currentEmotion = CHARADES_EMOTIONS[currentIndex];

  // Randomize options for current emotion
  const options = useMemo(() => {
    return [...currentEmotion.decoys, currentEmotion.emotion].sort(() => Math.random() - 0.5);
  }, [currentIndex]);

  const actorName = actorPartner === 'partner1' ? state.partner1Name : state.partner2Name;
  const guesserName = actorPartner === 'partner1' ? state.partner2Name : state.partner1Name;

  const handleStartGuessing = () => {
    setStep('guess');
    setShowHints(false);
  };

  const handleGuess = (choice: string) => {
    const correct = choice === currentEmotion.emotion;
    setLastGuessCorrect(correct);
    if (correct) {
      setCorrectCount(prev => prev + 1);
    }
    setStep('result');
  };

  const handleNextRound = () => {
    if (currentIndex < totalRounds - 1) {
      setCurrentIndex(prev => prev + 1);
      // Alternate actors
      setActorPartner(prev => prev === 'partner1' ? 'partner2' : 'partner1');
      setStep('actor');
      setShowHints(false);
    } else {
      setStep('complete');
    }
  };

  const handleComplete = () => {
    updateResponses({
      charadesGame: {
        correctCount,
        totalRounds
      }
    });
    nextStage();
  };

  const handleNeedHint = () => {
    setShowHints(true);
  };

  return (
    <StageWrapper
      title="בלי מילים"
      intro="האם את/ה יכול/ה להעביר רגש בלי לדבר?"
      showSkip={true}
      onSkip={skipStage}
    >
      <QuoteCard
        quote={QUOTES.CHARADES.text}
        source={QUOTES.CHARADES.source}
      />

      <div className="bg-white rounded-3xl p-8 shadow-xl border border-rose-50 text-center">
        {/* Progress indicator */}
        {step !== 'complete' && (
          <div className="mb-6 flex justify-center gap-2">
            {Array.from({ length: totalRounds }).map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full ${
                  i === currentIndex
                    ? 'bg-rose-500'
                    : i < currentIndex
                    ? 'bg-rose-300'
                    : 'bg-rose-100'
                }`}
              />
            ))}
          </div>
        )}

        {step === 'actor' && (
          <div className="space-y-6 animate-fadeIn">
            <p className="text-rose-500 font-bold text-lg">{actorName}, זה מה שאת/ה צריך/ה להעביר:</p>

            <div className="text-3xl font-bold text-gray-800 py-10 bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl border-2 border-rose-100">
              "{currentEmotion.emotion}"
            </div>

            <div className="bg-amber-50 p-4 rounded-xl border border-amber-200">
              <p className="text-amber-700 font-bold">⚠️ כללי המשחק:</p>
              <ul className="text-amber-600 text-sm mt-2 space-y-1">
                <li>• בלי מילים! רק הבעות פנים ושפת גוף</li>
                <li>• אפשר להשתמש בידיים ובתנועות</li>
                <li>• אסור לצביעה על חפצים או אנשים</li>
              </ul>
            </div>

            <button
              onClick={handleStartGuessing}
              className="w-full py-4 bg-rose-500 text-white rounded-2xl font-bold text-lg"
            >
              מוכן/ה, {guesserName} יכול/ה להסתכל ←
            </button>
          </div>
        )}

        {step === 'guess' && (
          <div className="space-y-6 animate-fadeIn">
            <p className="text-rose-600 font-bold">{guesserName}, נסי/ה לנחש מה {actorName} מרגיש/ה:</p>

            <div className="grid grid-cols-1 gap-3">
              {options.map(opt => (
                <button
                  key={opt}
                  onClick={() => handleGuess(opt)}
                  className="p-4 border-2 border-rose-100 rounded-xl hover:bg-rose-50 hover:border-rose-300 text-right transition-all"
                >
                  {opt}
                </button>
              ))}
            </div>

            {/* Need hint button */}
            {!showHints && (
              <button
                onClick={handleNeedHint}
                className="w-full py-2 text-amber-600 underline text-sm"
              >
                קשה? בקש/י רמז מ{actorName}
              </button>
            )}

            {/* Hint system */}
            {showHints && (
              <HintSystem
                partnerName={actorName}
                maxHints={2}
                hintTypes={['gesture', 'eliminate']}
              />
            )}
          </div>
        )}

        {step === 'result' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="text-6xl">{lastGuessCorrect ? '✨' : '🧐'}</div>
            <h4 className={`text-2xl font-bold ${lastGuessCorrect ? 'text-green-600' : 'text-amber-600'}`}>
              {lastGuessCorrect ? 'קלעתם בול!' : 'לא בדיוק...'}
            </h4>

            <div className="bg-rose-50 p-6 rounded-2xl">
              <p className="text-rose-600 text-sm mb-2">התשובה הנכונה:</p>
              <p className="text-xl font-bold text-rose-800">"{currentEmotion.emotion}"</p>
            </div>

            {!lastGuessCorrect && (
              <p className="text-rose-500 text-sm">
                💬 קחו רגע לדבר - איך {actorName} מרגיש/ה כשזה קורה?
              </p>
            )}

            <button
              onClick={handleNextRound}
              className="w-full py-4 bg-rose-500 text-white rounded-2xl font-bold text-lg"
            >
              {currentIndex < totalRounds - 1 ? 'לסיבוב הבא ←' : 'לסיכום ←'}
            </button>
          </div>
        )}

        {step === 'complete' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="text-6xl">🎭</div>
            <h3 className="text-3xl font-bold text-rose-800">סיימתם!</h3>

            <div className="bg-gradient-to-br from-rose-50 to-pink-50 p-8 rounded-2xl">
              <p className="text-5xl font-bold text-rose-600 mb-2">
                {correctCount}/{totalRounds}
              </p>
              <p className="text-rose-500">תשובות נכונות</p>
            </div>

            <p className="text-rose-600">
              {correctCount >= totalRounds * 0.7
                ? 'אתם מתקשרים מעולה גם בלי מילים!'
                : correctCount >= totalRounds * 0.4
                ? 'יש מקום לשיפור בתקשורת הלא-מילולית 😊'
                : 'כדאי לתרגל לקרוא אחד את השני!'}
            </p>

            <button
              onClick={handleComplete}
              className="w-full py-4 bg-rose-600 text-white rounded-2xl font-bold text-lg"
            >
              ממשיכים במסע ←
            </button>
          </div>
        )}
      </div>
    </StageWrapper>
  );
};

export default CharadesGame;
