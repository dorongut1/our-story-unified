// WelcomeStage - Improved from Project 1 with track selection
import React, { useState } from 'react';
import type { GameState, Track } from '../types';
import { QUOTES } from '../constants';
import QuoteCard from '../components/QuoteCard';
import TrackSelector from '../components/TrackSelector';

interface WelcomeStageProps {
  state: GameState;
  updateState: (updates: Partial<GameState>) => void;
  selectTrack: (track: Track) => void;
  calculateYearsMarried: (dateStr: string) => number;
}

const WelcomeStage: React.FC<WelcomeStageProps> = ({
  state,
  updateState,
  selectTrack,
  calculateYearsMarried
}) => {
  const [step, setStep] = useState<'details' | 'track'>('details');

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateState({ photoUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleContinueToTrack = () => {
    const years = calculateYearsMarried(state.weddingDate);
    updateState({ yearsMarried: years });
    setStep('track');
  };

  const yearsMarried = calculateYearsMarried(state.weddingDate);
  const canContinue = state.partner1Name && state.partner2Name && state.weddingDate;

  return (
    <div className="flex flex-col items-center animate-fadeIn">
      {/* Photo circle */}
      <div className="mb-8 w-48 h-48 rounded-full overflow-hidden border-4 border-rose-100 shadow-lg bg-rose-50 flex items-center justify-center">
        {state.photoUrl ? (
          <img src={state.photoUrl} alt="Couple" className="w-full h-full object-cover" />
        ) : (
          <div className="text-rose-200">
            <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        )}
      </div>

      {/* Quote card */}
      <QuoteCard
        quote={QUOTES.WELCOME.text}
        source={QUOTES.WELCOME.source}
      />

      <div className="w-full bg-white rounded-3xl p-8 shadow-xl border border-rose-50 space-y-6">
        <h2 className="text-3xl font-bold text-rose-900 text-center mb-2">הסיפור שלנו</h2>
        <p className="text-center text-rose-600 mb-8">מסע משותף דרך האהבה והזמן</p>

        {step === 'details' ? (
          <>
            {/* Names input */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-rose-700 mb-1">שם בן/בת הזוג 1</label>
                <input
                  type="text"
                  value={state.partner1Name}
                  onChange={(e) => updateState({ partner1Name: e.target.value })}
                  className="w-full p-3 rounded-xl border border-rose-100 focus:ring-2 focus:ring-rose-300 outline-none"
                  placeholder="שם מלא"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-rose-700 mb-1">שם בן/בת הזוג 2</label>
                <input
                  type="text"
                  value={state.partner2Name}
                  onChange={(e) => updateState({ partner2Name: e.target.value })}
                  className="w-full p-3 rounded-xl border border-rose-100 focus:ring-2 focus:ring-rose-300 outline-none"
                  placeholder="שם מלא"
                />
              </div>
            </div>

            {/* Wedding date */}
            <div>
              <label className="block text-sm font-bold text-rose-700 mb-1">תאריך החתונה</label>
              <input
                type="date"
                value={state.weddingDate}
                onChange={(e) => updateState({ weddingDate: e.target.value })}
                className="w-full p-3 rounded-xl border border-rose-100 focus:ring-2 focus:ring-rose-300 outline-none"
              />
            </div>

            {/* Photo upload */}
            <div>
              <label className="block text-sm font-bold text-rose-700 mb-1">תמונה משותפת (אופציונלי)</label>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="w-full text-sm text-rose-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-rose-50 file:text-rose-700 hover:file:bg-rose-100"
              />
            </div>

            {/* Preview */}
            {canContinue && (
              <div className="pt-6 border-t border-rose-100 text-center space-y-2 animate-bounceIn">
                <p className="text-2xl font-bold text-rose-900">{state.partner1Name} ו{state.partner2Name}</p>
                <p className="text-lg text-rose-500">{yearsMarried} שנים של אהבה</p>
                <p className="text-rose-400">בואו נחגוג את הדרך המשותפת</p>
              </div>
            )}

            {/* Continue button */}
            <button
              onClick={handleContinueToTrack}
              disabled={!canContinue}
              className="w-full py-4 bg-rose-600 text-white rounded-2xl font-bold text-lg shadow-lg hover:bg-rose-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              בחירת מסלול ←
            </button>
          </>
        ) : (
          <>
            {/* Show names summary */}
            <div className="text-center mb-6 pb-6 border-b border-rose-100">
              <p className="text-xl font-bold text-rose-900">{state.partner1Name} ו{state.partner2Name}</p>
              <p className="text-rose-500">{yearsMarried} שנים של אהבה</p>
            </div>

            {/* Track selector */}
            <TrackSelector onSelect={selectTrack} />

            {/* Back button */}
            <button
              onClick={() => setStep('details')}
              className="w-full py-2 text-rose-400 hover:text-rose-600 text-sm underline"
            >
              ← חזרה לעריכת פרטים
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default WelcomeStage;
