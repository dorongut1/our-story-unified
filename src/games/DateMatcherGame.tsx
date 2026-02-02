// DateMatcherGame - Improved from Project 2 with sweet penalties
import React, { useState, useMemo } from 'react';
import type { StageProps } from '../types';
import { QUOTES, DATE_OPTIONS, SWEET_PENALTIES } from '../constants';
import QuoteCard from '../components/QuoteCard';
import StageWrapper from '../components/StageWrapper';

const DateMatcherGame: React.FC<StageProps> = ({
  state,
  updateResponses,
  nextStage,
  skipStage
}) => {
  const [step, setStep] = useState<'partner1' | 'guess' | 'penalty' | 'complete'>('partner1');
  const [partner1Choices, setPartner1Choices] = useState<string[]>([]);
  const [foundChoices, setFoundChoices] = useState<string[]>([]);
  const [currentPenalty, setCurrentPenalty] = useState('');
  const [penalties, setPenalties] = useState(0);
  const [guessCount, setGuessCount] = useState(0);

  const maxChoices = 3;
  const maxGuesses = 6;

  // Shuffle date options for display
  const shuffledOptions = useMemo(() => {
    return [...DATE_OPTIONS].sort(() => Math.random() - 0.5);
  }, []);

  const handlePartner1Select = (optionId: string) => {
    if (partner1Choices.includes(optionId)) {
      setPartner1Choices(prev => prev.filter(id => id !== optionId));
    } else if (partner1Choices.length < maxChoices) {
      setPartner1Choices(prev => [...prev, optionId]);
    }
  };

  const handlePartner1Done = () => {
    setStep('guess');
  };

  const handleGuess = (optionId: string) => {
    if (foundChoices.includes(optionId)) return;

    setGuessCount(prev => prev + 1);

    if (partner1Choices.includes(optionId)) {
      // Correct guess!
      setFoundChoices(prev => [...prev, optionId]);

      // Check if all found
      if (foundChoices.length + 1 === maxChoices) {
        setStep('complete');
      }
    } else {
      // Wrong guess - penalty!
      const randomPenalty = SWEET_PENALTIES[Math.floor(Math.random() * SWEET_PENALTIES.length)];
      setCurrentPenalty(randomPenalty);
      setPenalties(prev => prev + 1);
      setStep('penalty');
    }

    // Check if out of guesses
    if (guessCount + 1 >= maxGuesses && foundChoices.length + (partner1Choices.includes(optionId) ? 1 : 0) < maxChoices) {
      setStep('complete');
    }
  };

  const handlePenaltyDone = () => {
    if (guessCount >= maxGuesses) {
      setStep('complete');
    } else {
      setStep('guess');
    }
  };

  const handleComplete = () => {
    updateResponses({
      dateMatcherGame: {
        partner1Choices,
        foundChoices,
        penalties
      }
    });
    nextStage();
  };

  const getOptionById = (id: string) => DATE_OPTIONS.find(o => o.id === id);

  return (
    <StageWrapper
      title="דראפט הדייטים"
      intro="מה הדייט המושלם בעיניך? בוא/י נגלה!"
      showSkip={true}
      onSkip={skipStage}
    >
      <QuoteCard
        quote={QUOTES.DATE_MATCHER.text}
        source={QUOTES.DATE_MATCHER.source}
      />

      <div className="bg-white rounded-3xl p-8 shadow-xl border border-rose-50">
        {step === 'partner1' && (
          <div className="space-y-6 animate-fadeIn">
            <p className="text-center text-rose-500 font-bold">
              {state.partner1Name}, בחר/י {maxChoices} דייטים שהיית רוצה:
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {shuffledOptions.map(option => (
                <button
                  key={option.id}
                  onClick={() => handlePartner1Select(option.id)}
                  className={`p-4 rounded-xl border-2 transition-all text-center ${
                    partner1Choices.includes(option.id)
                      ? 'border-rose-500 bg-rose-50 shadow-md'
                      : 'border-rose-100 hover:border-rose-300'
                  }`}
                >
                  <div className="text-3xl mb-2">{option.icon}</div>
                  <div className="text-sm">{option.label}</div>
                </button>
              ))}
            </div>

            <div className="text-center text-rose-400">
              נבחרו: {partner1Choices.length}/{maxChoices}
            </div>

            <button
              onClick={handlePartner1Done}
              disabled={partner1Choices.length !== maxChoices}
              className="w-full py-4 bg-rose-500 text-white rounded-2xl font-bold disabled:opacity-50"
            >
              סיימתי, {state.partner2Name} יכול/ה להסתכל!
            </button>
          </div>
        )}

        {step === 'guess' && (
          <div className="space-y-6 animate-fadeIn">
            <p className="text-center text-rose-500 font-bold">
              {state.partner2Name}, נחש/י את הבחירות של {state.partner1Name}!
            </p>

            {/* Progress */}
            <div className="flex justify-between items-center text-sm">
              <span className="text-green-600">מצאת: {foundChoices.length}/{maxChoices}</span>
              <span className="text-rose-400">ניסיונות: {guessCount}/{maxGuesses}</span>
              <span className="text-amber-600">עונשים: {penalties}</span>
            </div>

            {/* Found choices */}
            {foundChoices.length > 0 && (
              <div className="flex gap-2 justify-center">
                {foundChoices.map(id => {
                  const option = getOptionById(id);
                  return (
                    <div key={id} className="bg-green-100 p-2 rounded-xl text-center">
                      <div className="text-2xl">{option?.icon}</div>
                      <div className="text-xs text-green-700">{option?.label}</div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {shuffledOptions.map(option => (
                <button
                  key={option.id}
                  onClick={() => handleGuess(option.id)}
                  disabled={foundChoices.includes(option.id)}
                  className={`p-4 rounded-xl border-2 transition-all text-center ${
                    foundChoices.includes(option.id)
                      ? 'border-green-500 bg-green-100 opacity-60'
                      : 'border-rose-100 hover:border-rose-300 hover:bg-rose-50'
                  }`}
                >
                  <div className="text-3xl mb-2">{option.icon}</div>
                  <div className="text-sm">{option.label}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'penalty' && (
          <div className="space-y-6 animate-bounceIn text-center">
            <div className="text-6xl">😘</div>
            <h3 className="text-2xl font-bold text-amber-600">אופס! זה לא היה...</h3>

            <div className="bg-amber-50 p-6 rounded-2xl border-2 border-amber-200">
              <p className="text-amber-800 font-bold text-lg">העונש המתוק שלך:</p>
              <p className="text-amber-700 text-xl mt-2">{currentPenalty}</p>
            </div>

            <button
              onClick={handlePenaltyDone}
              className="w-full py-4 bg-amber-500 text-white rounded-2xl font-bold"
            >
              ביצעתי! ממשיכים ←
            </button>
          </div>
        )}

        {step === 'complete' && (
          <div className="space-y-8 animate-fadeIn text-center">
            <div className="text-6xl">💕</div>
            <h3 className="text-3xl font-bold text-rose-800">סיימתם!</h3>

            <div className="bg-gradient-to-br from-rose-50 to-pink-50 p-6 rounded-2xl">
              <p className="text-rose-600 mb-4">
                {state.partner2Name} מצא/ה {foundChoices.length} מתוך {maxChoices} דייטים
              </p>
              <p className="text-amber-600">
                ו"שילם/ה" {penalties} עונשים מתוקים 😘
              </p>
            </div>

            {/* Show all choices */}
            <div className="space-y-4">
              <p className="font-bold text-rose-700">הדייטים שבחר/ה {state.partner1Name}:</p>
              <div className="flex gap-4 justify-center flex-wrap">
                {partner1Choices.map(id => {
                  const option = getOptionById(id);
                  return (
                    <div key={id} className="bg-rose-50 p-4 rounded-xl text-center">
                      <div className="text-3xl mb-1">{option?.icon}</div>
                      <div className="text-sm text-rose-700">{option?.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="text-rose-500 italic">
              💡 רעיון: קבעו אחד מהדייטים האלה לשבוע הקרוב!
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

export default DateMatcherGame;
