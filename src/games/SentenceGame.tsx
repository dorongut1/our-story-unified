// SentenceGame - Improved from Project 3 with comparison
import React, { useState } from 'react';
import type { StageProps } from '../types';
import { QUOTES, SENTENCES } from '../constants';
import QuoteCard from '../components/QuoteCard';
import StageWrapper from '../components/StageWrapper';

const SentenceGame: React.FC<StageProps> = ({
  state,
  updateResponses,
  nextStage,
  skipStage
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [step, setStep] = useState<'partner1' | 'partner2' | 'reveal' | 'complete'>('partner1');
  const [partner1Answer, setPartner1Answer] = useState('');
  const [partner2Answer, setPartner2Answer] = useState('');
  const [allResponses, setAllResponses] = useState<Array<{
    sentence: string;
    partner1: string;
    partner2: string;
  }>>([]);

  const totalSentences = Math.min(SENTENCES.length, 5); // Limit to 5 sentences
  const currentSentence = SENTENCES[currentIndex];

  const handleSubmit = () => {
    if (step === 'partner1') {
      setStep('partner2');
    } else if (step === 'partner2') {
      setStep('reveal');
    }
  };

  const handleNext = () => {
    // Save current response
    setAllResponses(prev => [
      ...prev,
      {
        sentence: currentSentence,
        partner1: partner1Answer,
        partner2: partner2Answer
      }
    ]);

    if (currentIndex < totalSentences - 1) {
      setCurrentIndex(prev => prev + 1);
      setStep('partner1');
      setPartner1Answer('');
      setPartner2Answer('');
    } else {
      setStep('complete');
    }
  };

  const handleComplete = () => {
    // Calculate matches (simple similarity check)
    const matches = allResponses.filter(r => {
      const p1 = r.partner1.toLowerCase();
      const p2 = r.partner2.toLowerCase();
      // Check if answers share at least one significant word
      const p1Words = p1.split(/\s+/).filter(w => w.length > 2);
      const p2Words = p2.split(/\s+/).filter(w => w.length > 2);
      return p1Words.some(w => p2Words.includes(w));
    }).length;

    updateResponses({
      sentenceGame: {
        matches,
        sentences: allResponses
      }
    });
    nextStage();
  };

  return (
    <StageWrapper
      title="השלם את המשפט"
      intro="מה תגידו אתם? האם תחשבו על אותו דבר?"
      showSkip={true}
      onSkip={skipStage}
    >
      <QuoteCard
        quote={QUOTES.SENTENCE.text}
        source={QUOTES.SENTENCE.source}
      />

      <div className="bg-white rounded-3xl p-8 shadow-xl border border-rose-50">
        {/* Progress indicator */}
        {step !== 'complete' && (
          <div className="mb-6 flex justify-center gap-2">
            {Array.from({ length: totalSentences }).map((_, i) => (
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

        {/* Sentence display */}
        {step !== 'complete' && (
          <div className="text-xl text-center font-bold text-gray-800 py-4 bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl mb-6">
            "{currentSentence}"
          </div>
        )}

        {step === 'partner1' && (
          <div className="space-y-4 animate-fadeIn">
            <label className="block text-rose-500 font-bold text-center">
              {state.partner1Name}, השלם/י את המשפט:
            </label>
            <textarea
              value={partner1Answer}
              onChange={e => setPartner1Answer(e.target.value)}
              className="w-full p-4 border-2 border-rose-100 rounded-xl h-24 resize-none outline-none focus:border-rose-300"
              placeholder="כתוב/י את ההמשך שלך..."
            />
            <button
              onClick={handleSubmit}
              disabled={!partner1Answer.trim()}
              className="w-full py-4 bg-rose-500 text-white rounded-2xl font-bold disabled:opacity-50"
            >
              סיימתי, תור {state.partner2Name}
            </button>
            <p className="text-center text-rose-300 text-sm">
              (התשובה תוסתר)
            </p>
          </div>
        )}

        {step === 'partner2' && (
          <div className="space-y-4 animate-fadeIn">
            <label className="block text-rose-500 font-bold text-center">
              {state.partner2Name}, השלם/י את המשפט:
            </label>
            <textarea
              value={partner2Answer}
              onChange={e => setPartner2Answer(e.target.value)}
              className="w-full p-4 border-2 border-rose-100 rounded-xl h-24 resize-none outline-none focus:border-rose-300"
              placeholder="כתוב/י את ההמשך שלך..."
            />
            <button
              onClick={handleSubmit}
              disabled={!partner2Answer.trim()}
              className="w-full py-4 bg-rose-500 text-white rounded-2xl font-bold disabled:opacity-50"
            >
              חשוף תוצאות!
            </button>
          </div>
        )}

        {step === 'reveal' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-rose-50 p-6 rounded-xl border border-rose-100">
                <div className="text-xs text-rose-400 font-bold mb-2">{state.partner1Name}</div>
                <p className="text-gray-700 leading-relaxed">"{partner1Answer}"</p>
              </div>
              <div className="bg-amber-50 p-6 rounded-xl border border-amber-100">
                <div className="text-xs text-amber-400 font-bold mb-2">{state.partner2Name}</div>
                <p className="text-gray-700 leading-relaxed">"{partner2Answer}"</p>
              </div>
            </div>

            <div className="bg-rose-100/50 p-4 rounded-xl text-center">
              <p className="text-rose-700 italic">
                האם חשבתם על אותו דבר? דברו על זה רגע...
              </p>
            </div>

            <button
              onClick={handleNext}
              className="w-full py-4 bg-rose-500 text-white rounded-2xl font-bold"
            >
              {currentIndex < totalSentences - 1 ? 'למשפט הבא ←' : 'לסיכום ←'}
            </button>
          </div>
        )}

        {step === 'complete' && (
          <div className="space-y-8 animate-fadeIn text-center">
            <div className="text-6xl">📝</div>
            <h3 className="text-3xl font-bold text-rose-800">סיימתם!</h3>

            <p className="text-rose-600">
              עברתם על {totalSentences} משפטים ביחד.<br />
              ראיתם כמה אתם חושבים דומה?
            </p>

            {/* Summary of all responses */}
            <div className="space-y-4 text-right">
              {allResponses.map((response, i) => (
                <div key={i} className="bg-rose-50 p-4 rounded-xl">
                  <p className="text-rose-800 font-bold text-sm mb-2">"{response.sentence}"</p>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="text-rose-600">
                      <span className="font-bold">{state.partner1Name}:</span> {response.partner1}
                    </div>
                    <div className="text-amber-600">
                      <span className="font-bold">{state.partner2Name}:</span> {response.partner2}
                    </div>
                  </div>
                </div>
              ))}
            </div>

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

export default SentenceGame;
