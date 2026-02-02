// QuoteCard - Improved from Project 1
import React from 'react';

interface QuoteCardProps {
  quote: string;
  source: string;
  explanation?: string;
}

const QuoteCard: React.FC<QuoteCardProps> = ({ quote, source, explanation }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-6 border-r-4 border-rose-200 relative overflow-hidden group">
      {/* Decorative quote mark */}
      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
        <svg className="w-12 md:w-16 h-12 md:h-16 text-rose-900" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V3H21.017V15C21.017 18.3137 18.3307 21 15.017 21H14.017ZM3.017 21L3.017 18C3.017 16.8954 3.91243 16 5.017 16H8.017C8.56928 16 9.017 15.5523 9.017 15V9C9.017 8.44772 8.56928 8 8.017 8H5.017C3.91243 8 3.017 7.10457 3.017 6V3H10.017V15C10.017 18.3137 7.33071 21 4.017 21H3.017Z" />
        </svg>
      </div>

      <p className="text-lg md:text-xl font-light text-rose-800 leading-relaxed mb-3 text-center">
        {quote}
      </p>

      {source && (
        <p className="text-sm text-rose-400 text-center font-bold">
          — {source}
        </p>
      )}

      {explanation && (
        <p className="text-xs text-rose-300 text-center mt-2 italic">
          {explanation}
        </p>
      )}
    </div>
  );
};

export default QuoteCard;
