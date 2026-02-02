// GazeMomentStage - Special eye contact moment from Project 3
import React, { useState, useEffect, useRef } from 'react';
import type { StageProps } from '../types';
import { QUOTES } from '../constants';
import QuoteCard from '../components/QuoteCard';
import StageWrapper from '../components/StageWrapper';

const GazeMomentStage: React.FC<StageProps> = ({
  updateResponses,
  nextStage,
  skipStage
}) => {
  const [step, setStep] = useState<'intro' | 'gaze' | 'complete'>('intro');
  const [timer, setTimer] = useState(30);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (step === 'gaze' && timer > 0) {
      intervalRef.current = setInterval(() => {
        setTimer(t => t - 1);
      }, 1000);
    } else if (step === 'gaze' && timer === 0) {
      setStep('complete');
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [step, timer]);

  const startGaze = () => {
    setStep('gaze');
  };

  const handleComplete = () => {
    updateResponses({
      gazeMoment: { completed: true }
    });
    nextStage();
  };

  return (
    <StageWrapper
      title="רגע המבט"
      intro="לפני שנמשיך, בואו ניקח רגע מיוחד..."
      showSkip={true}
      onSkip={skipStage}
    >
      {step === 'intro' && (
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-rose-50 text-center space-y-8 animate-fadeIn">
          <QuoteCard
            quote={QUOTES.GAZE.text}
            source={QUOTES.GAZE.source}
          />

          <div className="space-y-4">
            <p className="text-rose-700 text-lg leading-relaxed">
              עכשיו, לפני שנמשיך, עצרו לרגע.
            </p>
            <p className="text-rose-600">
              שבו מול בן/בת הזוג, הניחו את הטלפון,<br />
              והסתכלו זה בעיניים של זה.
            </p>
            <p className="text-rose-500 font-bold">
              30 שניות של שקט. רק אתם.
            </p>
          </div>

          <div className="text-6xl">👀</div>

          <button
            onClick={startGaze}
            className="w-full py-4 bg-rose-600 text-white rounded-2xl font-bold text-lg hover:bg-rose-700"
          >
            מוכנים? נתחיל...
          </button>
        </div>
      )}

      {step === 'gaze' && (
        <div className="bg-gradient-to-br from-rose-50 to-pink-100 rounded-3xl p-12 shadow-2xl border border-rose-200 text-center space-y-8 animate-fadeIn">
          <h3 className="text-3xl font-bold text-rose-900">הסתכלו זה בעיניים</h3>

          <p className="text-rose-700 text-lg">
            תרגישו את הנוכחות אחד של השנייה...
          </p>

          {/* Timer circle */}
          <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
            <svg className="absolute inset-0 w-full h-full transform -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="#fecdd3"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="#f43f5e"
                strokeWidth="8"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 88}
                strokeDashoffset={2 * Math.PI * 88 * (1 - timer / 30)}
                className="transition-all duration-1000"
              />
            </svg>
            <span className="text-6xl font-bold text-rose-500">{timer}</span>
          </div>

          <p className="text-rose-400 italic text-sm">
            בלי לדבר. רק להסתכל ולראות.
          </p>
        </div>
      )}

      {step === 'complete' && (
        <div className="bg-white rounded-3xl p-12 shadow-xl border-4 border-rose-100 text-center space-y-8 animate-fadeIn">
          <div className="text-6xl">✨</div>

          <h3 className="text-4xl font-serif text-rose-900 italic">
            "הַעֲמִיקוּ רְאִיָּה"
          </h3>

          <p className="text-rose-600 text-lg leading-relaxed">
            לעצור, להסתכל, להיות נוכחים זה לזה.<br />
            לא רק לדבר אלא גם לראות באמת.
          </p>

          <div className="bg-rose-50 p-6 rounded-2xl">
            <p className="text-rose-700 italic">
              ברגע הזה, ראיתם זה את זה.<br />
              לא את התפקיד, לא את השגרה - את האדם.
            </p>
          </div>

          <button
            onClick={handleComplete}
            className="w-full py-4 bg-rose-600 text-white rounded-2xl font-bold text-lg hover:bg-rose-700"
          >
            להמשך המסע ←
          </button>
        </div>
      )}
    </StageWrapper>
  );
};

export default GazeMomentStage;
