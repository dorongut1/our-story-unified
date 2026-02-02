// PromiseStage - Improved from Project 2 with StageProps
import React, { useState } from 'react';
import type { StageProps } from '../types';
import { QUOTES } from '../constants';
import QuoteCard from '../components/QuoteCard';
import StageWrapper from '../components/StageWrapper';

const PromiseStage: React.FC<StageProps> = ({
  state,
  updateResponses,
  nextStage,
  skipStage
}) => {
  const [partnerTurn, setPartnerTurn] = useState<'partner1' | 'partner2' | 'reveal'>('partner1');
  const [promise, setPromise] = useState({ partner1: '', partner2: '' });
  const [improvement, setImprovement] = useState({ partner1: '', partner2: '' });
  const [message, setMessage] = useState({ partner1: '', partner2: '' });

  const handleDone = () => {
    if (partnerTurn === 'partner1') {
      setPartnerTurn('partner2');
    } else {
      setPartnerTurn('reveal');
    }
  };

  const handleNext = () => {
    updateResponses({
      stage6: {
        promise: { partner1: promise.partner1, partner2: promise.partner2 },
        improvement: { partner1: improvement.partner1, partner2: improvement.partner2 },
        message: { partner1: message.partner1, partner2: message.partner2 }
      }
    });
    nextStage();
  };

  const currentPartnerName = partnerTurn === 'partner1' ? state.partner1Name : state.partner2Name;
  const currentPartner = partnerTurn === 'reveal' ? 'partner1' : partnerTurn;
  const isComplete = partnerTurn !== 'reveal' &&
                     promise[currentPartner].trim() &&
                     improvement[currentPartner].trim();

  return (
    <StageWrapper
      title="ההבטחה"
      intro="נישואין הם הבטחה מתמשכת. בואו נחדש אותה..."
      showSkip={true}
      onSkip={skipStage}
    >
      <QuoteCard
        quote={QUOTES.PROMISE.text}
        source={QUOTES.PROMISE.source}
      />

      <div className="bg-white rounded-3xl p-8 shadow-xl border border-rose-50">
        {partnerTurn !== 'reveal' ? (
          <div className="space-y-6 animate-fadeIn">
            <p className="text-center text-rose-500 font-bold">
              חידוש הברית - תור {currentPartnerName}
            </p>

            {/* Promise */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-rose-700">אני מבטיח/ה לך ש...</label>
              <textarea
                className="w-full p-4 rounded-xl border border-rose-100 outline-none focus:ring-2 focus:ring-rose-200 h-24 resize-none"
                value={promise[partnerTurn]}
                onChange={e => setPromise({ ...promise, [partnerTurn]: e.target.value })}
                placeholder="הבטחה אחת לשנה הקרובה..."
              />
            </div>

            {/* Improvement */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-rose-700">מה אני מתחייב/ת לשפר בקשר שלנו?</label>
              <textarea
                className="w-full p-4 rounded-xl border border-rose-100 outline-none focus:ring-2 focus:ring-rose-200 h-24 resize-none"
                value={improvement[partnerTurn]}
                onChange={e => setImprovement({ ...improvement, [partnerTurn]: e.target.value })}
                placeholder="משהו אחד לעבוד עליו..."
              />
            </div>

            {/* Personal message */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-rose-700">מסר אישי לבן/בת הזוג:</label>
              <textarea
                className="w-full p-4 rounded-xl border border-rose-100 outline-none focus:ring-2 focus:ring-rose-200 h-24 resize-none"
                value={message[partnerTurn]}
                onChange={e => setMessage({ ...message, [partnerTurn]: e.target.value })}
                placeholder="משהו שרצית לומר..."
              />
            </div>

            <button
              onClick={handleDone}
              disabled={!isComplete}
              className="w-full py-4 bg-rose-500 text-white rounded-2xl font-bold disabled:opacity-50"
            >
              סיימתי לכתוב
            </button>
          </div>
        ) : (
          <div className="space-y-12 animate-fadeIn">
            {/* Covenant display */}
            <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-3xl p-8 border-2 border-rose-100 text-center space-y-8">
              <h3 className="text-3xl font-serif text-rose-900 border-b-2 border-rose-200 pb-4 italic">
                ברית של אהבה
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Partner 1 */}
                <div className="space-y-4">
                  <p className="font-bold text-rose-900 text-xl">{state.partner1Name}</p>
                  <div className="text-rose-700 space-y-3 text-right">
                    <p className="italic border-r-4 border-rose-200 pr-4">
                      "אני מבטיח/ה לך ש- {promise.partner1}"
                    </p>
                    <p className="text-sm border-r-4 border-rose-100 pr-4">
                      "אני מתחייב/ת לשפר: {improvement.partner1}"
                    </p>
                    {message.partner1 && (
                      <p className="text-sm italic text-rose-500 mt-4">
                        "{message.partner1}"
                      </p>
                    )}
                  </div>
                </div>

                {/* Partner 2 */}
                <div className="space-y-4">
                  <p className="font-bold text-rose-900 text-xl">{state.partner2Name}</p>
                  <div className="text-rose-700 space-y-3 text-right">
                    <p className="italic border-r-4 border-rose-200 pr-4">
                      "אני מבטיח/ה לך ש- {promise.partner2}"
                    </p>
                    <p className="text-sm border-r-4 border-rose-100 pr-4">
                      "אני מתחייב/ת לשפר: {improvement.partner2}"
                    </p>
                    {message.partner2 && (
                      <p className="text-sm italic text-rose-500 mt-4">
                        "{message.partner2}"
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="text-rose-400 text-sm mt-8 pt-4 border-t border-rose-100">
                נאמנות והתחדשות. הקשר דורש השקעה מתמדת.
              </div>
            </div>

            <button
              onClick={handleNext}
              className="w-full py-4 bg-rose-600 text-white rounded-2xl font-bold text-lg"
            >
              לסיום המרגש ←
            </button>
          </div>
        )}
      </div>
    </StageWrapper>
  );
};

export default PromiseStage;
