// FinaleStage - Improved certificate with summary from all stages
import React, { useState, useRef } from 'react';
import type { StageProps } from '../types';
import { TRACKS } from '../types';
import { QUOTES } from '../constants';
import QuoteCard from '../components/QuoteCard';
import StageWrapper from '../components/StageWrapper';

const FinaleStage: React.FC<StageProps> = ({
  state,
  updateResponses
}) => {
  const [partnerTurn, setPartnerTurn] = useState<'partner1' | 'partner2' | 'revealed'>('partner1');
  const [foreverMessage, setForeverMessage] = useState({ partner1: '', partner2: '' });
  const certRef = useRef<HTMLDivElement>(null);

  const handleDone = () => {
    if (partnerTurn === 'partner1') {
      setPartnerTurn('partner2');
    } else {
      // Save final message
      updateResponses({
        stage7: {
          foreverMessage: { partner1: foreverMessage.partner1, partner2: foreverMessage.partner2 }
        }
      });
      setPartnerTurn('revealed');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    if (confirm('האם אתם בטוחים שאתם רוצים להתחיל משחק חדש?')) {
      localStorage.removeItem('our-story-game-state');
      window.location.reload();
    }
  };

  const trackName = state.selectedTrack ? TRACKS[state.selectedTrack].name : '';

  return (
    <StageWrapper
      title="סיום המסע"
      intro="הסיפור שלכם ממשיך להיכתב בכל יום מחדש..."
      showSkip={false}
    >
      <QuoteCard
        quote={QUOTES.FINALE.text}
        source={QUOTES.FINALE.source}
      />

      {partnerTurn !== 'revealed' ? (
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-rose-50 space-y-6 text-center animate-fadeIn">
          <div className="text-5xl mb-4">💌</div>
          <h3 className="text-xl font-bold text-rose-900">משפט אחד לדרך...</h3>
          <p className="text-rose-600">
            כתבו זה לזה משפט אחד שתמיד ישמור עליו/עליה.<br />
            משהו שתמיד יזכיר את האהבה שלכם.
          </p>
          <p className="font-bold text-rose-500">
            תור {partnerTurn === 'partner1' ? state.partner1Name : state.partner2Name}
          </p>
          <textarea
            className="w-full p-4 rounded-xl border-2 border-rose-100 h-32 text-center text-lg outline-none focus:border-rose-300"
            value={foreverMessage[partnerTurn]}
            onChange={e => setForeverMessage({ ...foreverMessage, [partnerTurn]: e.target.value })}
            placeholder="משפט שאני רוצה שתשמור/י לתמיד..."
          />
          <button
            onClick={handleDone}
            disabled={!foreverMessage[partnerTurn].trim()}
            className="w-full py-4 bg-rose-600 text-white rounded-2xl font-bold disabled:opacity-50"
          >
            סיימתי לכתוב
          </button>
        </div>
      ) : (
        <div className="space-y-12 animate-fadeIn">
          {/* Certificate Container */}
          <div
            ref={certRef}
            className="bg-white p-8 md:p-12 shadow-2xl border-[16px] border-double border-rose-100 relative print:shadow-none print:border-rose-300"
          >
            {/* Decorative corner heart */}
            <div className="absolute top-4 right-4 opacity-10">
              <svg className="w-24 h-24 text-rose-900" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </div>

            <div className="text-center space-y-6">
              <h2 className="text-4xl font-serif font-bold text-rose-900 tracking-widest">
                תעודת אהבה
              </h2>
              <div className="h-1 w-32 bg-rose-200 mx-auto"></div>

              {/* Couple photo if exists */}
              {state.photoUrl && (
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-rose-100 shadow-md">
                  <img src={state.photoUrl} alt="Couple" className="w-full h-full object-cover" />
                </div>
              )}

              <p className="text-2xl font-bold text-rose-800">
                {state.partner1Name} ♥ {state.partner2Name}
              </p>

              <div className="space-y-1 py-4">
                <p className="text-rose-500">
                  נשואים מאז {state.weddingDate ? new Date(state.weddingDate).toLocaleDateString('he-IL') : ''}
                </p>
                <p className="text-rose-600 font-bold">
                  {state.yearsMarried} שנים של אהבה
                </p>
                <p className="text-rose-400 text-sm">{trackName}</p>
              </div>

              {/* Forever messages */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-y border-rose-50">
                <div className="space-y-4">
                  <p className="text-xs font-bold text-rose-300">המסר מ{state.partner1Name}</p>
                  <p className="text-lg italic text-rose-700">"{foreverMessage.partner1}"</p>
                </div>
                <div className="space-y-4">
                  <p className="text-xs font-bold text-rose-300">המסר מ{state.partner2Name}</p>
                  <p className="text-lg italic text-rose-700">"{foreverMessage.partner2}"</p>
                </div>
              </div>

              {/* Promises section (if available) */}
              {(state.responses.stage6.promise.partner1 || state.responses.stage6.promise.partner2) && (
                <div className="py-6 border-b border-rose-50">
                  <h4 className="text-sm font-bold text-rose-400 mb-4">ההבטחות שלנו</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                    {state.responses.stage6.promise.partner1 && (
                      <div className="text-rose-600">
                        <span className="font-bold">{state.partner1Name}:</span>{' '}
                        "{state.responses.stage6.promise.partner1}"
                      </div>
                    )}
                    {state.responses.stage6.promise.partner2 && (
                      <div className="text-rose-600">
                        <span className="font-bold">{state.partner2Name}:</span>{' '}
                        "{state.responses.stage6.promise.partner2}"
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Shared dream */}
              {state.responses.stage5.sharedDream && (
                <div className="py-4">
                  <p className="text-rose-400 text-sm">החלום המשותף שלנו:</p>
                  <p className="text-rose-700 font-bold">{state.responses.stage5.sharedDream}</p>
                </div>
              )}

              {/* Final quote */}
              <div className="pt-8">
                <p className="text-rose-900 font-serif text-xl italic leading-relaxed">
                  "מים רבים לא יוכלו לכבות את האהבה, ונהרות לא ישטפוה"
                </p>
                <p className="text-xs text-rose-300 mt-4">
                  נחתם בלב מלא ביום {new Date().toLocaleDateString('he-IL')}
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="text-center space-y-6 print:hidden">
            <div className="text-5xl">🌹</div>
            <h3 className="text-2xl font-bold text-rose-800">שהאהבה תמשיך לפרוח!</h3>
            <p className="text-rose-500">הסיפור שלכם רק התחיל...</p>

            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <button
                onClick={handlePrint}
                className="px-8 py-3 bg-white border-2 border-rose-500 text-rose-500 rounded-xl font-bold hover:bg-rose-50 transition-colors"
              >
                🖨️ שמירה/הדפסה
              </button>
              <button
                onClick={handleReset}
                className="px-8 py-3 bg-rose-500 text-white rounded-xl font-bold hover:bg-rose-600 transition-colors"
              >
                🔄 משחק חדש
              </button>
            </div>

            {/* Footer */}
            <p className="text-rose-300 text-sm pt-8">
              "הסיפור שלנו" - משחק זוגי ליום נישואין
            </p>
          </div>
        </div>
      )}
    </StageWrapper>
  );
};

export default FinaleStage;
