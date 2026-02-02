// TimelineGame - Improved from Project 3 with visual timeline
import React, { useState } from 'react';
import type { StageProps } from '../types';
import { QUOTES, TIMELINE_MILESTONES } from '../constants';
import QuoteCard from '../components/QuoteCard';
import StageWrapper from '../components/StageWrapper';

interface Milestone {
  id: string;
  title: string;
  icon: string;
}

const TimelineGame: React.FC<StageProps> = ({
  state,
  updateResponses,
  nextStage,
  skipStage
}) => {
  const [step, setStep] = useState<'select' | 'arrange' | 'review'>('select');
  const [selectedMilestones, setSelectedMilestones] = useState<Milestone[]>([]);
  const [timelineOrder, setTimelineOrder] = useState<Milestone[]>([]);
  const [availableMilestones, setAvailableMilestones] = useState<Milestone[]>([]);

  const minMilestones = 4;
  const maxMilestones = 8;

  // Initialize available milestones
  const initializeMilestones = () => {
    const relevant = TIMELINE_MILESTONES.slice(0, 10); // Take first 10
    setAvailableMilestones(relevant);
    setStep('select');
  };

  // Start fresh
  React.useEffect(() => {
    initializeMilestones();
  }, []);

  const handleSelectMilestone = (milestone: Milestone) => {
    if (selectedMilestones.find(m => m.id === milestone.id)) {
      setSelectedMilestones(prev => prev.filter(m => m.id !== milestone.id));
    } else if (selectedMilestones.length < maxMilestones) {
      setSelectedMilestones(prev => [...prev, milestone]);
    }
  };

  const handleStartArranging = () => {
    setTimelineOrder([]);
    setStep('arrange');
  };

  const handleAddToTimeline = (milestone: Milestone) => {
    if (timelineOrder.find(m => m.id === milestone.id)) return;
    setTimelineOrder(prev => [...prev, milestone]);
  };

  const handleRemoveFromTimeline = (milestone: Milestone) => {
    setTimelineOrder(prev => prev.filter(m => m.id !== milestone.id));
  };

  const handleResetTimeline = () => {
    setTimelineOrder([]);
  };

  const handleConfirmTimeline = () => {
    setStep('review');
  };

  const handleComplete = () => {
    updateResponses({
      timelineGame: {
        order: timelineOrder.map(m => m.id),
        completed: true
      }
    });
    nextStage();
  };

  const remainingMilestones = selectedMilestones.filter(
    m => !timelineOrder.find(t => t.id === m.id)
  );

  return (
    <StageWrapper
      title="מסע בזמן"
      intro="בואו נסדר את התחנות בסיפור שלכם"
      showSkip={true}
      onSkip={skipStage}
    >
      <QuoteCard
        quote={QUOTES.TIMELINE.text}
        source={QUOTES.TIMELINE.source}
      />

      <div className="bg-white rounded-3xl p-8 shadow-xl border border-rose-50">
        {step === 'select' && (
          <div className="space-y-6 animate-fadeIn">
            <p className="text-center text-rose-500 font-bold">
              בחרו {minMilestones}-{maxMilestones} תחנות שעברתם ביחד:
            </p>

            <div className="grid grid-cols-2 gap-3">
              {availableMilestones.map(milestone => (
                <button
                  key={milestone.id}
                  onClick={() => handleSelectMilestone(milestone)}
                  className={`p-4 rounded-xl border-2 transition-all text-center ${
                    selectedMilestones.find(m => m.id === milestone.id)
                      ? 'border-rose-500 bg-rose-50 shadow-md'
                      : 'border-rose-100 hover:border-rose-300'
                  }`}
                >
                  <div className="text-2xl mb-1">{milestone.icon}</div>
                  <div className="text-sm">{milestone.title}</div>
                </button>
              ))}
            </div>

            <div className="text-center text-rose-400">
              נבחרו: {selectedMilestones.length}/{maxMilestones}
            </div>

            <button
              onClick={handleStartArranging}
              disabled={selectedMilestones.length < minMilestones}
              className="w-full py-4 bg-rose-500 text-white rounded-2xl font-bold disabled:opacity-50"
            >
              עכשיו נסדר אותם! ←
            </button>
          </div>
        )}

        {step === 'arrange' && (
          <div className="space-y-6 animate-fadeIn">
            <p className="text-center text-rose-500 font-bold">
              סדרו את התחנות לפי הסדר הכרונולוגי שלכם:
            </p>

            {/* Available milestones to add */}
            {remainingMilestones.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm text-rose-400">לחצו להוספה לציר הזמן:</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {remainingMilestones.map(m => (
                    <button
                      key={m.id}
                      onClick={() => handleAddToTimeline(m)}
                      className="p-3 border-2 border-rose-100 rounded-xl hover:bg-rose-50 flex items-center gap-2"
                    >
                      <span className="text-xl">{m.icon}</span>
                      <span className="text-sm">{m.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Timeline display */}
            <div className="space-y-3 mt-6">
              <p className="text-sm text-rose-400">ציר הזמן שלכם:</p>
              {timelineOrder.length === 0 ? (
                <div className="p-6 border-2 border-dashed border-rose-200 rounded-xl text-center text-rose-300">
                  לחצו על תחנות להוספה לציר הזמן
                </div>
              ) : (
                timelineOrder.map((m, i) => (
                  <div
                    key={m.id}
                    className="flex items-center gap-3 p-4 bg-rose-50 rounded-xl border border-rose-100"
                  >
                    <span className="font-bold text-rose-500 w-6">{i + 1}.</span>
                    <span className="text-xl">{m.icon}</span>
                    <span className="flex-grow">{m.title}</span>
                    <button
                      onClick={() => handleRemoveFromTimeline(m)}
                      className="text-rose-300 hover:text-rose-500"
                    >
                      ✕
                    </button>
                  </div>
                ))
              )}
            </div>

            {timelineOrder.length > 0 && (
              <button
                onClick={handleResetTimeline}
                className="text-rose-400 underline text-sm block mx-auto"
              >
                אפס והתחל מחדש
              </button>
            )}

            <button
              onClick={handleConfirmTimeline}
              disabled={timelineOrder.length < minMilestones}
              className="w-full py-4 bg-rose-500 text-white rounded-2xl font-bold disabled:opacity-50"
            >
              זה הציר שלנו! ←
            </button>
          </div>
        )}

        {step === 'review' && (
          <div className="space-y-8 animate-fadeIn">
            <h3 className="text-2xl font-bold text-center text-rose-800">ציר הזמן שלכם</h3>

            {/* Visual timeline */}
            <div className="relative pr-8">
              {/* Timeline line */}
              <div className="absolute right-3 top-0 bottom-0 w-1 bg-gradient-to-b from-rose-200 via-rose-400 to-rose-200 rounded-full" />

              {/* Milestones */}
              <div className="space-y-6">
                {timelineOrder.map((m, i) => (
                  <div key={m.id} className="relative animate-fadeIn" style={{ animationDelay: `${i * 150}ms` }}>
                    {/* Dot on timeline */}
                    <div className="absolute -right-8 top-4 w-6 h-6 bg-rose-500 rounded-full border-4 border-white shadow-md flex items-center justify-center">
                      <span className="text-white text-xs font-bold">{i + 1}</span>
                    </div>

                    {/* Content */}
                    <div className="bg-gradient-to-l from-rose-50 to-white p-4 rounded-2xl border border-rose-100 mr-2">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{m.icon}</span>
                        <span className="font-bold text-rose-800">{m.title}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-rose-50 p-4 rounded-xl text-center">
              <p className="text-rose-700 italic">
                "{state.partner1Name} ו{state.partner2Name} - מסע של {state.yearsMarried || ''} שנים"
              </p>
            </div>

            <button
              onClick={handleComplete}
              className="w-full py-4 bg-rose-600 text-white rounded-2xl font-bold text-lg"
            >
              מדהים, ממשיכים ←
            </button>
          </div>
        )}
      </div>
    </StageWrapper>
  );
};

export default TimelineGame;
