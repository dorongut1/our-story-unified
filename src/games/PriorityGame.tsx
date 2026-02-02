// PriorityGame - Improved from Project 2 and 3 with hint system
import React, { useState } from 'react';
import type { StageProps } from '../types';
import { QUOTES, PRIORITY_LISTS } from '../constants';
import QuoteCard from '../components/QuoteCard';
import StageWrapper from '../components/StageWrapper';
import HintSystem from '../components/HintSystem';

const PriorityGame: React.FC<StageProps> = ({
  state,
  updateResponses,
  nextStage,
  skipStage
}) => {
  const [categoryIndex, setCategoryIndex] = useState(0);
  const [step, setStep] = useState<'add_custom' | 'setup' | 'guess' | 'success'>('add_custom');
  const [custom1, setCustom1] = useState('');
  const [custom2, setCustom2] = useState('');
  const [items, setItems] = useState<string[]>([]);
  const [targetOrder, setTargetOrder] = useState<string[]>([]);
  const [guessOrder, setGuessOrder] = useState<string[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [showHintSystem, setShowHintSystem] = useState(false);

  const currentCategory = PRIORITY_LISTS[categoryIndex];
  const totalCategories = PRIORITY_LISTS.length;

  const moveItem = (
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    index: number,
    direction: 'up' | 'down'
  ) => {
    const newList = [...list];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newList.length) return;
    [newList[index], newList[targetIndex]] = [newList[targetIndex], newList[index]];
    setList(newList);
  };

  const handleCustomItemsComplete = () => {
    const baseItems = [...currentCategory.items];
    if (custom1.trim()) baseItems.push(custom1.trim());
    if (custom2.trim()) baseItems.push(custom2.trim());
    setItems(baseItems);
    setStep('setup');
  };

  const handleSetupComplete = () => {
    setTargetOrder([...items]);
    // Shuffle for guessing
    setGuessOrder([...items].sort(() => Math.random() - 0.5));
    setStep('guess');
    setAttempts(0);
  };

  const handleCheckGuess = () => {
    const isCorrect = JSON.stringify(targetOrder) === JSON.stringify(guessOrder);
    const newAttempts = attempts + 1;
    setAttempts(newAttempts);
    setTotalAttempts(prev => prev + 1);

    if (isCorrect) {
      // Move to next category or success
      if (categoryIndex < totalCategories - 1) {
        setCategoryIndex(prev => prev + 1);
        setStep('add_custom');
        setCustom1('');
        setCustom2('');
        setShowHintSystem(false);
      } else {
        setStep('success');
      }
    } else {
      // Show hint system after wrong attempt
      setShowHintSystem(true);
    }
  };

  const handleComplete = () => {
    updateResponses({
      priorityGame: {
        partner1Order: targetOrder,
        partner2Guess: guessOrder,
        attempts: totalAttempts,
        customItems: [custom1, custom2].filter(Boolean)
      }
    });
    nextStage();
  };

  // Calculate correct positions for feedback
  const getCorrectCount = () => {
    let correct = 0;
    targetOrder.forEach((item, i) => {
      if (guessOrder[i] === item) correct++;
    });
    return correct;
  };

  return (
    <StageWrapper
      title="סדרי עדיפויות"
      intro="מה באמת חשוב לכם בבית שאתם בונים?"
      showSkip={true}
      onSkip={skipStage}
    >
      <QuoteCard
        quote={QUOTES.PRIORITY.text}
        source={QUOTES.PRIORITY.source}
      />

      <div className="bg-white rounded-3xl p-8 shadow-xl border border-rose-50 text-center">
        {/* Category indicator */}
        {step !== 'success' && (
          <div className="mb-6 flex justify-center gap-2">
            {PRIORITY_LISTS.map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full ${
                  i === categoryIndex
                    ? 'bg-rose-500'
                    : i < categoryIndex
                    ? 'bg-rose-300'
                    : 'bg-rose-100'
                }`}
              />
            ))}
          </div>
        )}

        {step === 'add_custom' && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-2xl font-bold text-rose-800 mb-4">{currentCategory.title}</h3>
            <p className="text-rose-600">
              תור {state.partner1Name} להוסיף שני נושאים משלכם:
            </p>

            <div className="space-y-4">
              <input
                type="text"
                value={custom1}
                onChange={(e) => setCustom1(e.target.value)}
                placeholder="נושא אישי 1 (אופציונלי)"
                className="w-full p-4 rounded-xl border-2 border-rose-100 focus:border-rose-300 outline-none"
              />
              <input
                type="text"
                value={custom2}
                onChange={(e) => setCustom2(e.target.value)}
                placeholder="נושא אישי 2 (אופציונלי)"
                className="w-full p-4 rounded-xl border-2 border-rose-100 focus:border-rose-300 outline-none"
              />
            </div>

            <button
              onClick={handleCustomItemsComplete}
              className="w-full py-4 bg-rose-500 text-white rounded-2xl font-bold shadow-lg"
            >
              המשך לדירוג ←
            </button>
          </div>
        )}

        {step === 'setup' && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-xl font-bold text-rose-800">{currentCategory.title}</h3>
            <p className="text-rose-600 font-bold">תור {state.partner1Name} לסדר:</p>
            <p className="text-xs text-rose-400">מהחשוב ביותר (למעלה) לפחות חשוב (למטה)</p>

            <div className="space-y-3">
              {items.map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-3 bg-rose-50 p-4 rounded-xl border border-rose-100 shadow-sm"
                >
                  <span className="font-bold text-rose-900 w-8">{index + 1}</span>
                  <span className="flex-grow text-right">{item}</span>
                  <div className="flex flex-col gap-1">
                    <button
                      onClick={() => moveItem(items, setItems, index, 'up')}
                      className="p-1 hover:bg-rose-200 rounded text-rose-600"
                    >
                      ▲
                    </button>
                    <button
                      onClick={() => moveItem(items, setItems, index, 'down')}
                      className="p-1 hover:bg-rose-200 rounded text-rose-600"
                    >
                      ▼
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleSetupComplete}
              className="w-full py-4 bg-rose-500 text-white rounded-2xl font-bold shadow-lg"
            >
              סיימתי, {state.partner2Name} יכול/ה להסתכל!
            </button>
          </div>
        )}

        {step === 'guess' && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-xl font-bold text-rose-800">{currentCategory.title}</h3>
            <p className="text-rose-600 font-bold">
              תור {state.partner2Name} לנחש את הסדר של {state.partner1Name}:
            </p>

            {/* Hint system */}
            {showHintSystem && (
              <div className="my-4">
                <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 mb-4">
                  <p className="text-amber-700 font-bold">
                    לא מדויק! {getCorrectCount()} מתוך {targetOrder.length} במקום הנכון.
                  </p>
                </div>
                <HintSystem
                  partnerName={state.partner1Name}
                  maxHints={3}
                  hintTypes={['word', 'eliminate', 'context']}
                />
              </div>
            )}

            <div className="space-y-3">
              {guessOrder.map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-3 bg-amber-50 p-4 rounded-xl border border-amber-100 shadow-sm"
                >
                  <span className="font-bold text-amber-900 w-8">{index + 1}</span>
                  <span className="flex-grow text-right">{item}</span>
                  <div className="flex flex-col gap-1">
                    <button
                      onClick={() => moveItem(guessOrder, setGuessOrder, index, 'up')}
                      className="p-1 hover:bg-amber-200 rounded text-amber-600"
                    >
                      ▲
                    </button>
                    <button
                      onClick={() => moveItem(guessOrder, setGuessOrder, index, 'down')}
                      className="p-1 hover:bg-amber-200 rounded text-amber-600"
                    >
                      ▼
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleCheckGuess}
              className="w-full py-4 bg-amber-500 text-white rounded-2xl font-bold shadow-lg hover:bg-amber-600"
            >
              בדקו אם צדקתי!
            </button>
          </div>
        )}

        {step === 'success' && (
          <div className="space-y-8 animate-fadeIn text-center">
            <div className="text-6xl animate-bounce">🎯</div>
            <h3 className="text-3xl font-bold text-rose-800">כל הכבוד!</h3>
            <p className="text-rose-600">
              עברתם את כל {totalCategories} הקטגוריות!<br />
              לקח לכם סה"כ {totalAttempts} ניסיונות.
            </p>

            <div className="space-y-2 bg-rose-50 p-6 rounded-2xl">
              <p className="font-bold text-rose-900 mb-4">סדר העדיפויות האחרון שלכם:</p>
              {targetOrder.map((item, i) => (
                <div key={i} className="text-rose-700 flex justify-center gap-2">
                  <span>{i + 1}.</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <button
              onClick={handleComplete}
              className="w-full py-4 bg-rose-600 text-white rounded-2xl font-bold text-lg hover:bg-rose-700"
            >
              ממשיכים במסע ←
            </button>
          </div>
        )}
      </div>
    </StageWrapper>
  );
};

export default PriorityGame;
