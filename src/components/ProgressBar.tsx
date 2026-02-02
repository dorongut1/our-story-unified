// ProgressBar - Shows game progress
import React from 'react';

interface ProgressBarProps {
  currentStage: number;
  totalStages: number;
  trackName?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  currentStage,
  totalStages,
  trackName
}) => {
  const progress = Math.round((currentStage / Math.max(totalStages - 1, 1)) * 100);

  return (
    <div className="w-full mb-6">
      {/* Track name and progress text */}
      <div className="flex justify-between items-center mb-2 text-sm">
        {trackName && (
          <span className="text-rose-400 font-medium">{trackName}</span>
        )}
        <span className="text-rose-300">
          שלב {currentStage} מתוך {totalStages - 1}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-rose-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-rose-400 to-rose-600 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Progress percentage */}
      <div className="text-center mt-1">
        <span className="text-xs text-rose-300">{progress}% הושלם</span>
      </div>
    </div>
  );
};

export default ProgressBar;
