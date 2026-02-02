// BeginningStage - Improved from Project 1 with StageProps
import React, { useState } from 'react';
import type { StageProps } from '../types';
import { QUOTES, BEGINNING_QUESTIONS } from '../constants';
import QuoteCard from '../components/QuoteCard';
import StageWrapper from '../components/StageWrapper';

const BeginningStage: React.FC<StageProps> = ({
  state,
  updateResponses,
  nextStage,
  skipStage
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [partnerTurn, setPartnerTurn] = useState<'partner1' | 'partner2' | 'reveal'>('partner1');
  const [tempAnswers, setTempAnswers] = useState({ partner1: '', partner2: '' });

  const question = BEGINNING_QUESTIONS[currentQuestionIndex];

  const handleDone = () => {
    if (partnerTurn === 'partner1') {
      setPartnerTurn('partner2');
    } else {
      setPartnerTurn('reveal');
    }
  };

  const handleNextQuestion = () => {
    const newStage1 = { ...state.responses.stage1 };
    // Update the specific question response
    (newStage1 as any)[question.id] = { ...tempAnswers };

    updateResponses({ stage1: newStage1 });

    if (currentQuestionIndex < BEGINNING_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setPartnerTurn('partner1');
      setTempAnswers({ partner1: '', partner2: '' });
    } else {
      nextStage();
    }
  };

  const progressText = `שאלה ${currentQuestionIndex + 1} מתוך ${BEGINNING_QUESTIONS.length}`;

  return (
    <StageWrapper
      title="ההתחלה"
      intro="כל סיפור אהבה מתחיל ברגע אחד מיוחד. בואו נחזור להתחלה..."
      showSkip={true}
      onSkip={skipStage}
    >
      <QuoteCard
        quote={QUOTES.BEGINNING.text}
        source={QUOTES.BEGINNING.source}
      />

      <div className="bg-white rounded-3xl p-8 shadow-xl border border-rose-50 text-center">
        {/* Progress indicator */}
        <div className="mb-4 text-sm text-rose-400">{progressText}</div>

        <h3 className="text-2xl font-bold text-rose-800 mb-8">{question.question}</h3>

        {partnerTurn !== 'reveal' ? (
          <div className="space-y-6">
            <p className="text-rose-500 font-bold">
              תורו/ה של {partnerTurn === 'partner1' ? state.partner1Name : state.partner2Name}
            </p>
            <textarea
              value={tempAnswers[partnerTurn]}
              onChange={(e) => setTempAnswers(prev => ({ ...prev, [partnerTurn]: e.target.value }))}
              className="w-full p-4 rounded-2xl border-2 border-rose-100 focus:border-rose-400 outline-none h-32 resize-none"
              placeholder="כתבו כאן את הזיכרון שלכם..."
            />
            <button
              onClick={handleDone}
              disabled={!tempAnswers[partnerTurn].trim()}
              className="w-full py-3 bg-rose-500 text-white rounded-xl font-bold hover:bg-rose-600 transition-colors disabled:opacity-50"
            >
              סיימתי
            </button>
            <p className="text-xs text-rose-300">(התשובה תוסתר לאחר לחיצה)</p>
          </div>
        ) : (
          <div className="space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-rose-50 p-6 rounded-2xl border-2 border-rose-100">
                <p className="text-xs font-bold text-rose-300 mb-2">{state.partner1Name}</p>
                <p className="text-rose-800 italic">"{tempAnswers.partner1}"</p>
              </div>
              <div className="bg-rose-50 p-6 rounded-2xl border-2 border-rose-100">
                <p className="text-xs font-bold text-rose-300 mb-2">{state.partner2Name}</p>
                <p className="text-rose-800 italic">"{tempAnswers.partner2}"</p>
              </div>
            </div>

            <div className="bg-rose-100/50 p-4 rounded-xl text-rose-700 text-sm">
              קחו רגע לדבר על זה. האם זכרתם את אותו הדבר?
            </div>

            <button
              onClick={handleNextQuestion}
              className="w-full py-4 bg-rose-600 text-white rounded-2xl font-bold text-lg hover:bg-rose-700"
            >
              {currentQuestionIndex === BEGINNING_QUESTIONS.length - 1 ? 'לשלב הבא ←' : 'לשאלה הבאה ←'}
            </button>
          </div>
        )}
      </div>

      {currentQuestionIndex === BEGINNING_QUESTIONS.length - 1 && partnerTurn === 'reveal' && (
        <p className="text-center text-rose-400 text-sm italic mt-4">
          "להעריך את נקודת ההתחלה. לזכור למה בחרתם זה בזה."
        </p>
      )}
    </StageWrapper>
  );
};

export default BeginningStage;
