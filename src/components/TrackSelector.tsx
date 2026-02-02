// TrackSelector - Allows users to select game track (quick/recommended/full)
import React from 'react';
import type { Track } from '../types';
import { TRACKS } from '../types';

interface TrackSelectorProps {
  onSelect: (track: Track) => void;
}

const TrackSelector: React.FC<TrackSelectorProps> = ({ onSelect }) => {
  const tracks = Object.values(TRACKS);

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-center text-rose-800 mb-6">
        בחרו את אורך המסע שלכם
      </h3>

      <div className="space-y-4">
        {tracks.map((track, index) => (
          <button
            key={track.id}
            onClick={() => onSelect(track.id)}
            className={`
              w-full p-6 rounded-2xl border-2 transition-all duration-300
              hover:scale-[1.02] hover:shadow-lg
              ${index === 1
                ? 'border-rose-400 bg-gradient-to-r from-rose-50 to-pink-50 shadow-md'
                : 'border-rose-100 bg-white hover:border-rose-200'
              }
            `}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-3xl">{track.emoji}</span>
                <div className="text-right">
                  <div className="font-bold text-rose-900 text-lg">
                    {track.name}
                    {index === 1 && (
                      <span className="mr-2 text-xs bg-rose-500 text-white px-2 py-1 rounded-full">
                        מומלץ
                      </span>
                    )}
                  </div>
                  <div className="text-rose-400 text-sm">
                    {track.duration} • {track.stageCount} שלבים
                  </div>
                </div>
              </div>
              <div className="text-rose-300 text-2xl">←</div>
            </div>

            {/* Track details */}
            <div className="mt-4 pt-4 border-t border-rose-50 text-right text-sm text-rose-500">
              {track.id === 'quick' && (
                <span>מושלם לערב קצר - כולל את השלבים המשמעותיים ביותר</span>
              )}
              {track.id === 'recommended' && (
                <span>האיזון המושלם - משחקים, שאלות עומק ורגע המבט</span>
              )}
              {track.id === 'full' && (
                <span>החוויה המלאה - כל השלבים והמשחקים לחגיגת אהבה שלמה</span>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Info note */}
      <p className="text-center text-rose-300 text-sm mt-6">
        💡 בכל מסלול ניתן לדלג על שלבים שתרצו לדלג עליהם
      </p>
    </div>
  );
};

export default TrackSelector;
