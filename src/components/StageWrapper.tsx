// StageWrapper - Improved from Project 1 with skip button
import React from 'react';

interface StageWrapperProps {
  title: string;
  intro?: string;
  children: React.ReactNode;
  showSkip?: boolean;
  onSkip?: () => void;
}

const StageWrapper: React.FC<StageWrapperProps> = ({
  title,
  intro,
  children,
  showSkip = true,
  onSkip
}) => {
  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div className="text-center mb-6">
        <h2 className="text-3xl md:text-4xl font-bold text-rose-800 mb-2">
          {title}
        </h2>
        {intro && (
          <p className="text-rose-500 text-lg">
            {intro}
          </p>
        )}
      </div>

      {/* Content */}
      <div className="space-y-6">
        {children}
      </div>

      {/* Skip button */}
      {showSkip && onSkip && (
        <div className="mt-6 text-center">
          <button
            onClick={onSkip}
            className="text-rose-300 hover:text-rose-400 text-sm underline transition-colors"
          >
            דלג על שלב זה →
          </button>
        </div>
      )}
    </div>
  );
};

export default StageWrapper;
