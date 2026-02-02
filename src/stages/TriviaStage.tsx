// TriviaStage - Improved from Project 2 with StageProps
import React, { useState } from 'react';
import type { StageProps } from '../types';
import { QUOTES, TRIVIA_QUESTIONS } from '../constants';
import QuoteCard from '../components/QuoteCard';
import StageWrapper from '../components/StageWrapper';

const TriviaStage: React.FC<StageProps> = ({
  state,
  updateResponses,
  nextStage,
  skipStage
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answeringPartner, setAnsweringPartner] = useState<'partner1' | 'partner2'>('partner1');
  const [step, setStep] = useState<'ask' | 'check' | 'score'>('ask');
  const [score, setScore] = useState(0);

  const question = TRIVIA_QUESTIONS[currentIdx];
  const targetName = answeringPartner === 'partner1' ? state.partner2Name : state.partner1Name;
  const partnerName = answeringPartner === 'partner1' ? state.partner1Name : state.partner2Name;

  // Replace [NAME] placeholder with actual name
  const questionText = question.q.replace('[NAME]', targetName);

  const handleConfirm = (correct: boolean) => {
    if (correct) setScore(s => s + 1);

    if (answeringPartner === 'partner1') {
      setAnsweringPartner('partner2');
      setStep('ask');
    } else {
      if (currentIdx < TRIVIA_QUESTIONS.length - 1) {
        setCurrentIdx(prev => prev + 1);
        setAnsweringPartner('partner1');
        setStep('ask');
      } else {
        setStep('score');
      }
    }
  };

  const calculateCompatibility = () => {
    const maxScore = TRIVIA_QUESTIONS.length * 2;
    return Math.round((score / maxScore) * 100);
  };

  const handleFinish = () => {
    updateResponses({
      stage2: { score, totalQuestions: TRIVIA_QUESTIONS.length }
    });
    nextStage();
  };

  return (
    <StageWrapper
      title="כמה אתם מכירים?"
      intro={`אחרי ${state.yearsMarried || 'שנים'} שנים ביחד, בואו נראה כמה באמת מכירים!`}
      showSkip={true}
      onSkip={skipStage}
    >
      <QuoteCard
        quote={QUOTES.TRIVIA.text}
        source={QUOTES.TRIVIA.source}
        explanation={QUOTES.TRIVIA.explanation}
      />

      <div className="bg-white rounded-3xl p-8 shadow-xl border border-rose-50 text-center min-h-[400px] flex flex-col justify-center">
        {step === 'ask' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Category indicator */}
            <div className={`px-4 py-2 rounded-full inline-block font-bold text-sm ${
              question.category === 'easy'
                ? 'bg-green-50 text-green-600'
                : 'bg-purple-50 text-purple-600'
            }`}>
              {question.category === 'easy' ? '🎯 שאלת חימום' : '💎 שאלת עומק'}
            </div>

            <div className="bg-rose-50 px-4 py-2 rounded-full inline-block text-rose-500 font-bold">
              תור {partnerName} לענות
            </div>

            <h3 className="text-3xl font-bold text-rose-800 leading-tight">
              {questionText}
            </h3>

            <button
              onClick={() => setStep('check')}
              className="w-full py-4 bg-rose-500 text-white rounded-2xl font-bold text-lg hover:bg-rose-600 shadow-md"
            >
              עניתי! בואו נבדוק...
            </button>
          </div>
        )}

        {step === 'check' && (
          <div className="space-y-8 animate-slideUp">
            <h3 className="text-2xl font-bold text-rose-800 mb-4">האם {partnerName} צדק/ה?</h3>
            <p className="text-rose-400 italic">שמעו את התשובה מ{targetName}</p>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => handleConfirm(true)}
                className="py-6 bg-green-500 text-white rounded-2xl font-bold text-xl hover:bg-green-600 shadow-lg flex flex-col items-center gap-2"
              >
                <span>✅</span>
                <span>בדיוק!</span>
              </button>
              <button
                onClick={() => handleConfirm(false)}
                className="py-6 bg-rose-400 text-white rounded-2xl font-bold text-xl hover:bg-rose-500 shadow-lg flex flex-col items-center gap-2"
              >
                <span>❌</span>
                <span>לא ממש...</span>
              </button>
            </div>
          </div>
        )}

        {step === 'score' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="relative inline-block">
              <div className="w-32 h-32 rounded-full border-8 border-rose-100 flex items-center justify-center">
                <span className="text-4xl font-bold text-rose-600">{calculateCompatibility()}%</span>
              </div>
              <div className="absolute -top-4 -right-4 text-4xl">🏆</div>
            </div>
            <h3 className="text-3xl font-bold text-rose-800">
              {calculateCompatibility() >= 80 ? 'התאמה מדהימה!' :
               calculateCompatibility() >= 60 ? 'מכירים טוב!' :
               'יש עוד מה לגלות!'}
            </h3>
            <p className="text-rose-600">
              {calculateCompatibility() > 70
                ? "אתם פשוט מכירים אחד את השנייה כמו את כף היד שלכם!"
                : "תמיד יש עוד מה לגלות, וזה מה שהופך את המסע למעניין."}
            </p>
            <p className="text-rose-400 text-sm">
              ענו נכון על {score} מתוך {TRIVIA_QUESTIONS.length * 2} שאלות
            </p>
            <button
              onClick={handleFinish}
              className="w-full py-4 bg-rose-600 text-white rounded-2xl font-bold text-lg hover:bg-rose-700"
            >
              ממשיכים במסע ←
            </button>
          </div>
        )}
      </div>

      {/* Progress dots */}
      {step !== 'score' && (
        <div className="flex justify-center gap-1 mt-4">
          {TRIVIA_QUESTIONS.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i === currentIdx ? 'w-8 bg-rose-400' : i < currentIdx ? 'w-2 bg-rose-300' : 'w-2 bg-rose-100'
              }`}
            />
          ))}
        </div>
      )}
    </StageWrapper>
  );
};

export default TriviaStage;
