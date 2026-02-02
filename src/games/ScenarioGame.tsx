// ScenarioGame - Improved from Project 2 with comparison reveal
import React, { useState } from 'react';
import type { StageProps } from '../types';
import { QUOTES, SCENARIOS } from '../constants';
import QuoteCard from '../components/QuoteCard';
import StageWrapper from '../components/StageWrapper';

const ScenarioGame: React.FC<StageProps> = ({
  state,
  updateResponses,
  nextStage,
  skipStage
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [step, setStep] = useState<'partner1' | 'partner2' | 'reveal' | 'complete'>('partner1');
  const [partner1Choice, setPartner1Choice] = useState('');
  const [partner2Choice, setPartner2Choice] = useState('');
  const [allResponses, setAllResponses] = useState<Array<{
    scenario: string;
    partner1: string;
    partner2: string;
    matched: boolean;
  }>>([]);

  const totalScenarios = Math.min(SCENARIOS.length, 5); // Limit to 5 scenarios
  const currentScenario = SCENARIOS[currentIndex];

  const handleSelect = (choice: string) => {
    if (step === 'partner1') {
      setPartner1Choice(choice);
      setStep('partner2');
    } else if (step === 'partner2') {
      setPartner2Choice(choice);
      setStep('reveal');
    }
  };

  const handleNext = () => {
    const matched = partner1Choice === partner2Choice;
    setAllResponses(prev => [
      ...prev,
      {
        scenario: currentScenario.scenario,
        partner1: partner1Choice,
        partner2: partner2Choice,
        matched
      }
    ]);

    if (currentIndex < totalScenarios - 1) {
      setCurrentIndex(prev => prev + 1);
      setStep('partner1');
      setPartner1Choice('');
      setPartner2Choice('');
    } else {
      setStep('complete');
    }
  };

  const handleComplete = () => {
    const matches = allResponses.filter(r => r.matched).length;
    updateResponses({
      scenarioGame: {
        matches,
        scenarios: allResponses
      }
    });
    nextStage();
  };

  const matched = partner1Choice === partner2Choice;

  return (
    <StageWrapper
      title="מה הייתי עושה?"
      intro="בואו נבדוק כמה אתם מכירים את הבחירות אחד של השני"
      showSkip={true}
      onSkip={skipStage}
    >
      <QuoteCard
        quote={QUOTES.SCENARIO.text}
        source={QUOTES.SCENARIO.source}
      />

      <div className="bg-white rounded-3xl p-8 shadow-xl border border-rose-50">
        {/* Progress indicator */}
        {step !== 'complete' && (
          <div className="mb-6 flex justify-center gap-2">
            {Array.from({ length: totalScenarios }).map((_, i) => (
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

        {/* Scenario display */}
        {step !== 'complete' && (
          <div className="text-xl text-center font-bold text-gray-800 py-6 bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl mb-6">
            {currentScenario.scenario}
          </div>
        )}

        {(step === 'partner1' || step === 'partner2') && (
          <div className="space-y-4 animate-fadeIn">
            <p className="text-center text-rose-500 font-bold mb-4">
              {step === 'partner1' ? state.partner1Name : state.partner2Name}, מה היית עושה?
            </p>

            <div className="grid grid-cols-1 gap-3">
              {currentScenario.options.map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleSelect(option)}
                  className="p-4 border-2 border-rose-100 rounded-xl hover:bg-rose-50 hover:border-rose-300 text-right transition-all"
                >
                  {option}
                </button>
              ))}
            </div>

            {step === 'partner2' && (
              <p className="text-center text-rose-300 text-sm">
                (בחרו מבלי לראות את הבחירה של {state.partner1Name})
              </p>
            )}
          </div>
        )}

        {step === 'reveal' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Match indicator */}
            <div className={`text-center p-6 rounded-2xl ${matched ? 'bg-green-50' : 'bg-amber-50'}`}>
              <div className="text-5xl mb-2">{matched ? '🎯' : '🤔'}</div>
              <h4 className={`text-2xl font-bold ${matched ? 'text-green-600' : 'text-amber-600'}`}>
                {matched ? 'חשבתם אותו דבר!' : 'חשבתם אחרת...'}
              </h4>
            </div>

            {/* Choices display */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className={`p-6 rounded-xl border-2 ${matched ? 'border-green-200 bg-green-50' : 'border-rose-200 bg-rose-50'}`}>
                <div className="text-xs font-bold mb-2 text-rose-500">{state.partner1Name}</div>
                <p className="text-gray-800">{partner1Choice}</p>
              </div>
              <div className={`p-6 rounded-xl border-2 ${matched ? 'border-green-200 bg-green-50' : 'border-amber-200 bg-amber-50'}`}>
                <div className="text-xs font-bold mb-2 text-amber-500">{state.partner2Name}</div>
                <p className="text-gray-800">{partner2Choice}</p>
              </div>
            </div>

            {!matched && (
              <div className="bg-rose-100/50 p-4 rounded-xl text-center">
                <p className="text-rose-700 italic">
                  💬 זו הזדמנות לדבר - למה בחרתם אחרת?
                </p>
              </div>
            )}

            <button
              onClick={handleNext}
              className="w-full py-4 bg-rose-500 text-white rounded-2xl font-bold"
            >
              {currentIndex < totalScenarios - 1 ? 'לתרחיש הבא ←' : 'לסיכום ←'}
            </button>
          </div>
        )}

        {step === 'complete' && (
          <div className="space-y-8 animate-fadeIn text-center">
            <div className="text-6xl">🎭</div>
            <h3 className="text-3xl font-bold text-rose-800">סיימתם!</h3>

            {/* Score display */}
            <div className="bg-gradient-to-br from-rose-50 to-pink-50 p-8 rounded-2xl">
              <p className="text-5xl font-bold text-rose-600 mb-2">
                {allResponses.filter(r => r.matched).length}/{totalScenarios}
              </p>
              <p className="text-rose-500">תרחישים שחשבתם אותו דבר</p>
            </div>

            <p className="text-rose-600">
              {allResponses.filter(r => r.matched).length >= totalScenarios * 0.7
                ? 'אתם ממש מכירים אחד את השני! 🎉'
                : allResponses.filter(r => r.matched).length >= totalScenarios * 0.4
                ? 'יש מקום להכיר יותר את הדרך שבה חושבים 😊'
                : 'מעניין לראות כמה אתם שונים - זה מה שהופך אתכם מעניינים!'}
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

export default ScenarioGame;
