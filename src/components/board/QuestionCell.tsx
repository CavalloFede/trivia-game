'use client';

import { Question } from '@/types';
import { cn } from '@/lib/utils';

interface QuestionCellProps {
  question: Question;
  isGameMaster: boolean;
  onClick?: () => void;
}

export function QuestionCell({ question, isGameMaster, onClick }: QuestionCellProps) {
  const { isUsed, points, isRed } = question;

  return (
    <button
      onClick={!isUsed ? onClick : undefined}
      disabled={isUsed}
      className={cn(
        'relative w-full aspect-square rounded-lg transition-all duration-300',
        'flex flex-col items-center justify-center',
        'focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 focus:ring-offset-bg-dark',
        isUsed
          ? 'bg-used/30 border-2 border-used cursor-not-allowed'
          : 'bg-primary hover:bg-primary-light hover:scale-105 text-secondary cursor-pointer shadow-lg hover:shadow-xl'
      )}
      aria-label={`${points} puntos${isUsed ? ', ya respondida' : ''}`}
    >
      {isUsed ? (
        <>
          {/* Checkmark icon */}
          <svg
            className="w-8 h-8 md:w-10 md:h-10 text-success mb-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 13l4 4L19 7"
            />
          </svg>
          <span className="text-text-secondary/50 text-sm line-through">{points}</span>
        </>
      ) : (
        <span className="text-3xl md:text-4xl font-bold">{points}</span>
      )}

      {/* Red indicator - only visible to Game Master */}
      {isGameMaster && isRed && !isUsed && (
        <span
          className="absolute top-2 right-2 w-3 h-3 bg-error rounded-full animate-pulse"
          title="Pregunta Roja (x2)"
        />
      )}
    </button>
  );
}
