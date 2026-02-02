// AppreciationStage - Improved from Project 2 with StageProps
import React, { useState } from 'react';
import type { StageProps } from '../types';
import { QUOTES } from '../constants';
import QuoteCard from '../components/QuoteCard';
import StageWrapper from '../components/StageWrapper';

const AppreciationStage: React.FC<StageProps> = ({
  state,
  updateResponses,
  nextStage,
  skipStage
}) => {
  const [partnerTurn, setPartnerTurn] = useState<'partner1' | 'partner2' | 'reveal'>('partner1');
  const [traits, setTraits] = useState({ partner1: ['', '', ''], partner2: ['', '', ''] });
  const [gratitude, setGratitude] = useState({ partner1: '', partner2: '' });
  const [admiredTrait, setAdmiredTrait] = useState({ partner1: '', partner2: '' });

  const handleDone = () => {
    if (partnerTurn === 'partner1') {
      setPartnerTurn('partner2');
    } else {
      setPartnerTurn('reveal');
    }
  };

  const handleNext = () => {
    updateResponses({
      stage4: {
        loveTraits: { partner1: traits.partner1, partner2: traits.partner2 },
        gratitude: { partner1: gratitude.partner1, partner2: gratitude.partner2 },
        admiredTrait: { partner1: admiredTrait.partner1, partner2: admiredTrait.partner2 }
      }
    });
    nextStage();
  };

  const currentPartnerName = partnerTurn === 'partner1' ? state.partner1Name : state.partner2Name;
  const currentPartner = partnerTurn === 'reveal' ? 'partner1' : partnerTurn;
  const isComplete = partnerTurn !== 'reveal' &&
                     traits[currentPartner].some((t: string) => t.trim()) &&
                     gratitude[currentPartner].trim() &&
                     admiredTrait[currentPartner].trim();

  return (
    <StageWrapper
      title="מה שאני אוהב/ת בך"
      intro="עכשיו הזמן לומר את מה שלפעמים שוכחים לומר..."
      showSkip={true}
      onSkip={skipStage}
    >
      <QuoteCard
        quote={QUOTES.APPRECIATION.text}
        source={QUOTES.APPRECIATION.source}
      />

      <div className="bg-white rounded-3xl p-8 shadow-xl border border-rose-50">
        {partnerTurn !== 'reveal' ? (
          <div className="space-y-6 animate-fadeIn">
            <p className="text-center text-rose-500 font-bold mb-4">
              תור {currentPartnerName} להביע הערכה
            </p>

            {/* Three traits */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-rose-700">3 דברים שאני אוהב/ת בך:</label>
              {traits[partnerTurn].map((trait, i) => (
                <input
                  key={i}
                  value={trait}
                  onChange={(e) => {
                    const newTraits = { ...traits };
                    newTraits[partnerTurn][i] = e.target.value;
                    setTraits(newTraits);
                  }}
                  className="w-full p-3 rounded-xl border border-rose-100 focus:ring-2 focus:ring-rose-200 outline-none"
                  placeholder={`${i + 1}. תכונה או דבר שאת/ה אוהב/ת`}
                />
              ))}
            </div>

            {/* Gratitude */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-rose-700">תודה מיוחדת על...</label>
              <textarea
                value={gratitude[partnerTurn]}
                onChange={(e) => setGratitude({ ...gratitude, [partnerTurn]: e.target.value })}
                className="w-full p-3 rounded-xl border border-rose-100 focus:ring-2 focus:ring-rose-200 outline-none h-24 resize-none"
                placeholder="משהו ספציפי שתרצו להודות עליו"
              />
            </div>

            {/* Admired trait */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-rose-700">תכונה שאני מתפעל/ת ממנה:</label>
              <input
                value={admiredTrait[partnerTurn]}
                onChange={(e) => setAdmiredTrait({ ...admiredTrait, [partnerTurn]: e.target.value })}
                className="w-full p-3 rounded-xl border border-rose-100 focus:ring-2 focus:ring-rose-200 outline-none"
                placeholder="תכונה אחת שגורמת לך להתפעל"
              />
            </div>

            <button
              onClick={handleDone}
              disabled={!isComplete}
              className="w-full py-3 bg-rose-500 text-white rounded-xl font-bold shadow-md disabled:opacity-50"
            >
              סיימתי לכתוב
            </button>
          </div>
        ) : (
          <div className="space-y-12 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Partner 1 Card */}
              <div className="bg-white p-8 rounded-3xl border border-rose-100 shadow-sm relative transform rotate-1">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-rose-500 text-white px-4 py-1 rounded-full text-xs font-bold">
                  מכתב מ{state.partner1Name}
                </div>
                <div className="mt-4 space-y-4">
                  <p className="font-bold text-rose-900 border-b border-rose-50 pb-2">אני אוהב/ת בך:</p>
                  <ul className="space-y-2">
                    {traits.partner1.filter(t => t.trim()).map((t, i) => (
                      <li key={i} className="text-rose-700 flex items-start gap-2">
                        <span>♥</span> {t}
                      </li>
                    ))}
                  </ul>
                  <p className="font-bold text-rose-900 border-b border-rose-50 pb-2 mt-6">תודה על:</p>
                  <p className="text-rose-700 italic">"{gratitude.partner1}"</p>
                  <p className="font-bold text-rose-900 border-b border-rose-50 pb-2 mt-6">מתפעל/ת מ:</p>
                  <p className="text-rose-700">{admiredTrait.partner1}</p>
                </div>
              </div>

              {/* Partner 2 Card */}
              <div className="bg-white p-8 rounded-3xl border border-rose-100 shadow-sm relative transform -rotate-1">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-rose-500 text-white px-4 py-1 rounded-full text-xs font-bold">
                  מכתב מ{state.partner2Name}
                </div>
                <div className="mt-4 space-y-4">
                  <p className="font-bold text-rose-900 border-b border-rose-50 pb-2">אני אוהב/ת בך:</p>
                  <ul className="space-y-2">
                    {traits.partner2.filter(t => t.trim()).map((t, i) => (
                      <li key={i} className="text-rose-700 flex items-start gap-2">
                        <span>♥</span> {t}
                      </li>
                    ))}
                  </ul>
                  <p className="font-bold text-rose-900 border-b border-rose-50 pb-2 mt-6">תודה על:</p>
                  <p className="text-rose-700 italic">"{gratitude.partner2}"</p>
                  <p className="font-bold text-rose-900 border-b border-rose-50 pb-2 mt-6">מתפעל/ת מ:</p>
                  <p className="text-rose-700">{admiredTrait.partner2}</p>
                </div>
              </div>
            </div>

            <div className="text-center bg-rose-50 p-6 rounded-2xl italic text-rose-800">
              "לא להתבייש לומר מילים טובות. הכרת הטוב היא יסוד לקשר בריא."
            </div>

            <button
              onClick={handleNext}
              className="w-full py-4 bg-rose-600 text-white rounded-2xl font-bold text-lg"
            >
              ממשיכים קדימה ←
            </button>
          </div>
        )}
      </div>
    </StageWrapper>
  );
};

export default AppreciationStage;
