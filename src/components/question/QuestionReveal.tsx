'use client';

import { Question, Category } from '@/types';
import { extractYouTubeId } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface QuestionRevealProps {
  question: Question;
  category: Category;
  showAnswer: boolean;
  isGameMaster?: boolean;
  onClose?: () => void;
  playAudio?: boolean; // Only play audio on player view to avoid double audio
}

export function QuestionReveal({
  question,
  category,
  showAnswer,
  isGameMaster = false,
  onClose,
  playAudio = true,
}: QuestionRevealProps) {
  const youtubeId = question.youtubeUrl ? extractYouTubeId(question.youtubeUrl) : null;

  return (
    <div className="fixed inset-0 z-50 bg-bg-dark flex items-center justify-center p-8 animate-in fade-in duration-300">
      {/* Close button for GM */}
      {isGameMaster && onClose && (
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-3 rounded-full bg-surface hover:bg-error text-text-primary transition-colors"
          title="Cerrar (Esc)"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}

      <div className="max-w-4xl w-full text-center space-y-8">
        {/* Category and Points */}
        <div>
          <span className="text-secondary text-xl uppercase tracking-widest">
            {category.name}
          </span>
          <div className="flex items-center justify-center gap-4 mt-2">
            <span className="text-6xl font-bold text-secondary">
              {question.points}
            </span>
            <span className="text-3xl text-text-secondary">PUNTOS</span>
          </div>

          {/* Red indicator for GM */}
          {isGameMaster && question.isRed && (
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-error/20 rounded-full">
              <span className="w-3 h-3 bg-error rounded-full animate-pulse" />
              <span className="text-error font-bold">PREGUNTA ROJA - VALE {question.points * 2} PUNTOS</span>
            </div>
          )}
        </div>

        {/* Question Content */}
        <div className="bg-bg-card rounded-2xl p-8 border border-surface shadow-2xl">
          {/* Images */}
          {question.type === 'image' && question.imageUrls && question.imageUrls.length > 0 && (
            <div className={cn(
              'mb-6 gap-4 justify-center',
              question.imageUrls.length === 1 ? 'flex' : 'grid grid-cols-2'
            )}>
              {question.imageUrls.map((url, index) => (
                <img
                  key={index}
                  src={url}
                  alt={`Imagen ${index + 1}`}
                  className={cn(
                    'rounded-lg shadow-lg object-contain',
                    question.imageUrls!.length === 1 ? 'max-h-80' : 'max-h-48'
                  )}
                />
              ))}
            </div>
          )}

          {/* Audio */}
          {question.type === 'audio' && youtubeId && (
            <div className="mb-6 flex justify-center">
              <div className="bg-bg-dark rounded-xl p-8 flex flex-col items-center gap-4">
                <div className="text-6xl">🎵</div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-8 bg-secondary rounded animate-pulse" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-12 bg-secondary rounded animate-pulse" style={{ animationDelay: '100ms' }} />
                  <div className="w-2 h-6 bg-secondary rounded animate-pulse" style={{ animationDelay: '200ms' }} />
                  <div className="w-2 h-10 bg-secondary rounded animate-pulse" style={{ animationDelay: '300ms' }} />
                  <div className="w-2 h-8 bg-secondary rounded animate-pulse" style={{ animationDelay: '400ms' }} />
                </div>
                <span className="text-text-secondary">
                  {playAudio ? 'Escucha con atencion...' : '(Audio en vista jugadores)'}
                </span>
                {/* Hidden YouTube iframe for audio - only on player view */}
                {playAudio && (
                  <iframe
                    className="w-0 h-0 absolute"
                    src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&controls=0`}
                    allow="autoplay"
                    title="Audio"
                  />
                )}
              </div>
            </div>
          )}

          {/* Question Text */}
          <p className="text-2xl md:text-4xl text-text-primary leading-relaxed font-medium">
            {question.text}
          </p>

          {/* Answer */}
          <div
            className={cn(
              'mt-8 pt-6 border-t border-surface transition-all duration-500',
              showAnswer ? 'opacity-100' : 'opacity-0'
            )}
          >
            <span className="text-text-secondary text-sm uppercase tracking-wide">
              Respuesta
            </span>
            <p className="text-3xl md:text-4xl font-bold text-success mt-2">
              {question.answer}
            </p>
          </div>
        </div>

        {/* GM instruction */}
        {isGameMaster && (
          <p className="text-text-secondary text-sm">
            Usa el panel lateral para revelar respuesta y asignar puntos
          </p>
        )}
      </div>
    </div>
  );
}
