'use client';

import { Question } from '@/types';
import { cn } from '@/lib/utils';

interface QuestionCardProps {
  question: Question;
  onEdit: () => void;
  onDelete: () => void;
}

export function QuestionCard({ question, onEdit, onDelete }: QuestionCardProps) {
  const typeIcons = {
    text: '📝',
    image: '🖼️',
    audio: '🎵',
  };

  return (
    <div className="group relative bg-bg-dark rounded-lg p-4 border border-surface hover:border-primary-light transition-colors">
      <div className="flex items-start gap-4">
        {/* Points badge */}
        <div
          className={cn(
            'flex-shrink-0 w-16 h-16 rounded-lg flex flex-col items-center justify-center',
            question.isRed ? 'bg-error/20 border border-error' : 'bg-primary/20 border border-primary'
          )}
        >
          <span className="text-xl font-bold text-secondary">{question.points}</span>
          <span className="text-xs text-text-secondary">pts</span>
        </div>

        {/* Question content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span title={`Tipo: ${question.type}`}>{typeIcons[question.type]}</span>
            {question.isRed && (
              <span className="px-2 py-0.5 text-xs font-medium bg-error/20 text-error rounded-full">
                ROJA x2
              </span>
            )}
          </div>
          <p className="text-text-primary line-clamp-2">{question.text}</p>
          <p className="text-sm text-text-secondary mt-1 line-clamp-1">
            R: {question.answer}
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex-shrink-0 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={onEdit}
            className="p-2 rounded-lg text-text-secondary hover:text-secondary hover:bg-surface transition-colors"
            title="Editar"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </button>
          <button
            onClick={onDelete}
            className="p-2 rounded-lg text-text-secondary hover:text-error hover:bg-surface transition-colors"
            title="Eliminar"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Thumbnail preview for image/audio */}
      {question.type === 'image' && question.imageUrls && question.imageUrls.length > 0 && (
        <div className="mt-3 ml-20 flex gap-2">
          {question.imageUrls.slice(0, 4).map((url, index) => (
            <img
              key={index}
              src={url}
              alt={`Preview ${index + 1}`}
              className="h-12 w-12 rounded object-cover"
            />
          ))}
          {question.imageUrls.length > 4 && (
            <span className="text-xs text-text-secondary self-center">
              +{question.imageUrls.length - 4}
            </span>
          )}
        </div>
      )}
      {question.type === 'audio' && question.youtubeUrl && (
        <div className="mt-3 ml-20">
          <span className="text-xs text-text-secondary">
            🔗 {question.youtubeUrl.substring(0, 40)}...
          </span>
        </div>
      )}
    </div>
  );
}
