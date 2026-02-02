// MomentsStage - Improved from Project 2 with StageProps
import React, { useState } from 'react';
import type { StageProps } from '../types';
import { QUOTES, MOMENTS_QUESTIONS } from '../constants';
import QuoteCard from '../components/QuoteCard';
import StageWrapper from '../components/StageWrapper';

const MomentsStage: React.FC<StageProps> = ({
  state,
  updateResponses,
  nextStage,
  skipStage
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [partnerTurn, setPartnerTurn] = useState<'partner1' | 'partner2' | 'reveal'>('partner1');
  const [tempAnswers, setTempAnswers] = useState({ partner1: '', partner2: '' });

  const question = MOMENTS_QUESTIONS[currentIdx];

  const handleDone = () => {
    if (partnerTurn === 'partner1') {
      setPartnerTurn('partner2');
    } else {
      setPartnerTurn('reveal');
    }
  };

  const handleNext = () => {
    const newStage3 = { ...state.responses.stage3 };
    (newStage3 as any)[question.id] = { ...tempAnswers };
    updateResponses({ stage3: newStage3 });

    if (currentIdx < MOMENTS_QUESTIONS.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setPartnerTurn('partner1');
      setTempAnswers({ partner1: '', partner2: '' });
    } else {
      nextStage();
    }
  };

  return (
    <StageWrapper
      title="הרגעים שלנו"
      intro="החיים הם מסע עם עליות וירידות. ביחד עברתם את כולם..."
      showSkip={true}
      onSkip={skipStage}
    >
      <QuoteCard
        quote={QUOTES.MOMENTS.text}
        source={QUOTES.MOMENTS.source}
      />

      <div className="bg-white rounded-3xl p-8 shadow-xl border border-rose-50">
        {/* Progress indicator */}
        <div className="mb-4 text-center text-sm text-rose-400">
          זיכרון {currentIdx + 1} מתוך {MOMENTS_QUESTIONS.length}
        </div>

        <h3 className="text-2xl font-bold text-rose-800 text-center mb-8">{question.question}</h3>

        {partnerTurn !== 'reveal' ? (
          <div className="space-y-6">
            <p className="text-center text-rose-500 font-bold">
              עכשיו תור {partnerTurn === 'partner1' ? state.partner1Name : state.partner2Name}
            </p>
            <textarea
              value={tempAnswers[partnerTurn]}
              onChange={(e) => setTempAnswers(prev => ({ ...prev, [partnerTurn]: e.target.value }))}
              className="w-full p-4 rounded-2xl border-2 border-rose-100 focus:border-rose-400 outline-none h-32 resize-none"
              placeholder="כתבו כאן..."
            />
            <button
              onClick={handleDone}
              disabled={!tempAnswers[partnerTurn].trim()}
              className="w-full py-3 bg-rose-500 text-white rounded-xl font-bold shadow-md disabled:opacity-50"
            >
              סיימתי
            </button>
          </div>
        ) : (
          <div className="space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-amber-50 p-6 rounded-2xl border-2 border-amber-100 shadow-inner">
                <p className="text-xs font-bold text-amber-400 mb-2">{state.partner1Name}</p>
                <p className="text-amber-900 leading-relaxed">"{tempAnswers.partner1}"</p>
              </div>
              <div className="bg-rose-50 p-6 rounded-2xl border-2 border-rose-100 shadow-inner">
                <p className="text-xs font-bold text-rose-400 mb-2">{state.partner2Name}</p>
                <p className="text-rose-900 leading-relaxed">"{tempAnswers.partner2}"</p>
              </div>
            </div>

            <div className="bg-rose-100/50 p-4 rounded-xl text-rose-700 text-sm text-center">
              קחו רגע לדבר על הזיכרון הזה. מה הוא מעורר בכם?
            </div>

            <button
              onClick={handleNext}
              className="w-full py-4 bg-rose-600 text-white rounded-2xl font-bold text-lg"
            >
              {currentIdx === MOMENTS_QUESTIONS.length - 1 ? 'לשלב הבא ←' : 'לזיכרון הבא ←'}
            </button>
          </div>
        )}
      </div>

      {/* Progress dots */}
      <div className="flex justify-center gap-1 mt-4">
        {MOMENTS_QUESTIONS.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all ${
              i === currentIdx ? 'w-8 bg-rose-400' : i < currentIdx ? 'w-2 bg-rose-300' : 'w-2 bg-rose-100'
            }`}
          />
        ))}
      </div>
    </StageWrapper>
  );
};

export default MomentsStage;
