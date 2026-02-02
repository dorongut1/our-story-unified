// HintSystem - Universal hint mechanism for interactive games
import React, { useState } from 'react';
import type { HintType } from '../types';

interface HintSystemProps {
  partnerName: string; // The partner who gives hints
  maxHints?: number;
  onHintUsed?: (hintNumber: number, hintContent: string) => void;
  hintTypes?: HintType[];
}

const HINT_TYPE_LABELS: Record<HintType, { label: string; icon: string; placeholder: string }> = {
  word: { label: 'רמז במילה אחת', icon: '💬', placeholder: 'כתוב/י מילה אחת...' },
  gesture: { label: 'הדגמה בלי מילים', icon: '🎭', placeholder: 'תאר/י את ההדגמה...' },
  eliminate: { label: 'פסילת אפשרות', icon: '❌', placeholder: 'איזו אפשרות לפסול?' },
  context: { label: 'רמז הקשרי', icon: '💭', placeholder: 'תן/י הקשר...' },
  partial: { label: 'חשיפה חלקית', icon: '👁️', placeholder: 'מה לחשוף?' }
};

const HintSystem: React.FC<HintSystemProps> = ({
  partnerName,
  maxHints = 3,
  onHintUsed,
  hintTypes = ['word', 'gesture', 'eliminate']
}) => {
  const [hintsUsed, setHintsUsed] = useState<string[]>([]);
  const [currentHint, setCurrentHint] = useState('');
  const [isGivingHint, setIsGivingHint] = useState(false);
  const [selectedHintType, setSelectedHintType] = useState<HintType | null>(null);

  const hintsRemaining = maxHints - hintsUsed.length;
  const canGiveHint = hintsRemaining > 0;

  const handleStartHint = () => {
    if (!canGiveHint) return;
    setIsGivingHint(true);
    // Auto-select hint type based on hint number
    const hintIndex = hintsUsed.length;
    if (hintIndex < hintTypes.length) {
      setSelectedHintType(hintTypes[hintIndex]);
    }
  };

  const handleSubmitHint = () => {
    if (!currentHint.trim() || !selectedHintType) return;

    const hintWithType = `${HINT_TYPE_LABELS[selectedHintType].icon} ${currentHint}`;
    setHintsUsed([...hintsUsed, hintWithType]);
    onHintUsed?.(hintsUsed.length + 1, currentHint);
    setCurrentHint('');
    setIsGivingHint(false);
    setSelectedHintType(null);
  };

  const handleCancelHint = () => {
    setIsGivingHint(false);
    setCurrentHint('');
    setSelectedHintType(null);
  };

  return (
    <div className="space-y-4">
      {/* Previous hints display */}
      {hintsUsed.length > 0 && (
        <div className="space-y-2">
          {hintsUsed.map((hint, index) => (
            <div
              key={index}
              className="bg-amber-50 p-3 rounded-xl border-r-4 border-amber-400 animate-fadeIn"
            >
              <div className="text-xs text-amber-600 font-bold mb-1">
                רמז {index + 1} מ{partnerName}:
              </div>
              <div className="text-amber-800">{hint}</div>
            </div>
          ))}
        </div>
      )}

      {/* Hint input section */}
      {isGivingHint ? (
        <div className="bg-rose-50 p-4 rounded-xl border border-rose-200 animate-bounceIn space-y-4">
          <div className="text-rose-700 font-bold text-center">
            {partnerName}, תן/י רמז!
          </div>

          {/* Hint type selector */}
          {!selectedHintType && (
            <div className="flex flex-wrap justify-center gap-2">
              {hintTypes.slice(hintsUsed.length).map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedHintType(type)}
                  className="px-4 py-2 bg-white border-2 border-rose-200 rounded-full hover:border-rose-400 transition-colors"
                >
                  {HINT_TYPE_LABELS[type].icon} {HINT_TYPE_LABELS[type].label}
                </button>
              ))}
            </div>
          )}

          {/* Hint input */}
          {selectedHintType && (
            <>
              <div className="text-center text-sm text-rose-500">
                {HINT_TYPE_LABELS[selectedHintType].icon} {HINT_TYPE_LABELS[selectedHintType].label}
              </div>
              <input
                type="text"
                value={currentHint}
                onChange={(e) => setCurrentHint(e.target.value)}
                placeholder={HINT_TYPE_LABELS[selectedHintType].placeholder}
                className="w-full p-3 rounded-xl border-2 border-rose-200 focus:border-rose-400 outline-none"
                autoFocus
              />
              <div className="flex gap-2">
                <button
                  onClick={handleSubmitHint}
                  disabled={!currentHint.trim()}
                  className="flex-1 py-3 bg-rose-500 text-white rounded-xl font-bold disabled:opacity-50"
                >
                  שלח רמז
                </button>
                <button
                  onClick={handleCancelHint}
                  className="px-4 py-3 bg-gray-200 text-gray-600 rounded-xl"
                >
                  ביטול
                </button>
              </div>
            </>
          )}
        </div>
      ) : (
        /* Hint button */
        canGiveHint && (
          <button
            onClick={handleStartHint}
            className="w-full py-3 bg-gradient-to-r from-amber-100 to-amber-50 text-amber-700 rounded-xl border-2 border-amber-200 hover:border-amber-400 transition-all font-medium"
          >
            💡 תן/י רמז ({hintsRemaining} נותרו)
          </button>
        )
      )}

      {/* No more hints message */}
      {!canGiveHint && !isGivingHint && hintsUsed.length > 0 && (
        <div className="text-center text-rose-400 text-sm">
          כל הרמזים נוצלו! נסו לנחש עכשיו 🎯
        </div>
      )}
    </div>
  );
};

export default HintSystem;
