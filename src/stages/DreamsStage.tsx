// DreamsStage - Improved from Project 2 with StageProps
import React, { useState } from 'react';
import type { StageProps } from '../types';
import { QUOTES } from '../constants';
import QuoteCard from '../components/QuoteCard';
import StageWrapper from '../components/StageWrapper';

const DreamsStage: React.FC<StageProps> = ({
  state,
  updateResponses,
  nextStage,
  skipStage
}) => {
  const [partnerTurn, setPartnerTurn] = useState<'partner1' | 'partner2' | 'reveal'>('partner1');
  const [tempAnswers, setTempAnswers] = useState({
    vision: { partner1: '', partner2: '' },
    sharedDream: '',
    yearGoal: '',
    messageToFuture: { partner1: '', partner2: '' }
  });

  const handleDone = () => {
    if (partnerTurn === 'partner1') {
      setPartnerTurn('partner2');
    } else {
      setPartnerTurn('reveal');
    }
  };

  const handleNext = () => {
    updateResponses({
      stage5: {
        fiveYearVision: tempAnswers.vision,
        sharedDream: tempAnswers.sharedDream,
        yearGoal: tempAnswers.yearGoal,
        messageToFuture: tempAnswers.messageToFuture
      }
    });
    nextStage();
  };

  const currentPartnerName = partnerTurn === 'partner1' ? state.partner1Name : state.partner2Name;

  return (
    <StageWrapper
      title="החלומות שלנו"
      intro="אחרי שהסתכלנו אחורה, בואו נסתכל קדימה..."
      showSkip={true}
      onSkip={skipStage}
    >
      <QuoteCard
        quote={QUOTES.DREAMS.text}
        source={QUOTES.DREAMS.source}
      />

      <div className="bg-white rounded-3xl p-8 shadow-xl border border-rose-50 space-y-6 animate-fadeIn">
        {partnerTurn !== 'reveal' ? (
          <>
            <p className="text-center text-rose-500 font-bold mb-4">
              תור {currentPartnerName}
            </p>

            {/* Vision question */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-rose-700">
                איפה את/ה רואה אותנו בעוד 5 שנים?
              </label>
              <textarea
                className="w-full p-4 rounded-xl border border-rose-100 focus:ring-2 focus:ring-rose-200 outline-none h-24 resize-none"
                placeholder="תארו את החלום..."
                value={tempAnswers.vision[partnerTurn]}
                onChange={e => setTempAnswers({
                  ...tempAnswers,
                  vision: { ...tempAnswers.vision, [partnerTurn]: e.target.value }
                })}
              />
            </div>

            {/* Message to future self */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-rose-700">
                מסר לבן/בת הזוג בעתיד:
              </label>
              <textarea
                className="w-full p-4 rounded-xl border border-rose-100 focus:ring-2 focus:ring-rose-200 outline-none h-24 resize-none"
                placeholder="מה תרצו לומר לעצמכם בעוד שנה?"
                value={tempAnswers.messageToFuture[partnerTurn]}
                onChange={e => setTempAnswers({
                  ...tempAnswers,
                  messageToFuture: { ...tempAnswers.messageToFuture, [partnerTurn]: e.target.value }
                })}
              />
            </div>

            <button
              onClick={handleDone}
              disabled={!tempAnswers.vision[partnerTurn].trim() || !tempAnswers.messageToFuture[partnerTurn].trim()}
              className="w-full py-3 bg-rose-500 text-white rounded-xl font-bold shadow-md disabled:opacity-50"
            >
              סיימתי
            </button>
          </>
        ) : (
          <>
            {/* Reveal visions */}
            <h3 className="text-xl font-bold text-rose-800 text-center">החזון שלכם</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-rose-50 p-6 rounded-2xl border border-rose-100">
                <p className="text-xs font-bold text-rose-400 mb-2">{state.partner1Name}</p>
                <p className="text-rose-800">"{tempAnswers.vision.partner1}"</p>
              </div>
              <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
                <p className="text-xs font-bold text-amber-400 mb-2">{state.partner2Name}</p>
                <p className="text-amber-800">"{tempAnswers.vision.partner2}"</p>
              </div>
            </div>

            {/* Shared inputs (write together) */}
            <div className="border-t border-rose-100 pt-6 space-y-4">
              <h4 className="font-bold text-rose-800 text-center">עכשיו ביחד:</h4>

              <div className="space-y-2">
                <label className="block text-sm font-bold text-rose-700">מה החלום המשותף שלכם?</label>
                <input
                  className="w-full p-4 rounded-xl border border-rose-100 text-center font-bold text-rose-700 outline-none focus:ring-2 focus:ring-rose-200"
                  placeholder="חלום אחד ששניכם חולקים..."
                  value={tempAnswers.sharedDream}
                  onChange={e => setTempAnswers({ ...tempAnswers, sharedDream: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-bold text-rose-700">מטרה אחת לשנה הקרובה:</label>
                <input
                  className="w-full p-4 rounded-xl border border-rose-100 text-center font-bold text-rose-700 outline-none focus:ring-2 focus:ring-rose-200"
                  placeholder="משהו שתעשו ביחד השנה..."
                  value={tempAnswers.yearGoal}
                  onChange={e => setTempAnswers({ ...tempAnswers, yearGoal: e.target.value })}
                />
              </div>
            </div>

            {/* Messages to future */}
            <div className="border-t border-rose-100 pt-6 space-y-4">
              <h4 className="font-bold text-rose-800 text-center">המסרים לעתיד:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-rose-50 to-pink-50 p-6 rounded-2xl border border-rose-100">
                  <p className="text-xs font-bold text-rose-400 mb-2">מ{state.partner1Name}:</p>
                  <p className="text-rose-800 italic">"{tempAnswers.messageToFuture.partner1}"</p>
                </div>
                <div className="bg-gradient-to-br from-amber-50 to-yellow-50 p-6 rounded-2xl border border-amber-100">
                  <p className="text-xs font-bold text-amber-400 mb-2">מ{state.partner2Name}:</p>
                  <p className="text-amber-800 italic">"{tempAnswers.messageToFuture.partner2}"</p>
                </div>
              </div>
            </div>

            <button
              onClick={handleNext}
              disabled={!tempAnswers.sharedDream.trim()}
              className="w-full py-4 bg-rose-600 text-white rounded-2xl font-bold text-lg disabled:opacity-50"
            >
              ממשיכים במסע ←
            </button>
          </>
        )}
      </div>
    </StageWrapper>
  );
};

export default DreamsStage;
