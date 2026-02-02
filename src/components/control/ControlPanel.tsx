'use client';

import { Question, Category } from '@/types';
import { Button } from '@/components/ui';

interface ControlPanelProps {
  currentQuestion: Question | null;
  currentCategory: Category | null;
  isQuestionRevealed: boolean;
  isAnswerRevealed: boolean;
  onRevealQuestion: () => void;
  onRevealAnswer: () => void;
  onCloseQuestion: () => void;
  onMarkAsUsed: () => void;
}

export function ControlPanel({
  currentQuestion,
  currentCategory,
  isQuestionRevealed,
  isAnswerRevealed,
  onRevealQuestion,
  onRevealAnswer,
  onCloseQuestion,
  onMarkAsUsed,
}: ControlPanelProps) {
  if (!currentQuestion) {
    return (
      <div className="bg-bg-dark rounded-lg p-6 border border-surface text-center">
        <div className="text-4xl mb-3">👆</div>
        <p className="text-text-secondary">
          Selecciona una pregunta del tablero para comenzar
        </p>
      </div>
    );
  }

  const actualPoints = currentQuestion.isRed
    ? currentQuestion.points * 2
    : currentQuestion.points;

  return (
    <div className="bg-bg-dark rounded-lg p-4 border border-surface space-y-4">
      {/* Header: Category + Points */}
      <div className="flex items-center justify-between">
        <span className="text-secondary font-medium uppercase text-sm">
          {currentCategory?.name}
        </span>
        <span className="text-2xl font-bold text-secondary">
          {currentQuestion.points} pts
        </span>
      </div>

      {/* Red Question Badge */}
      {currentQuestion.isRed && (
        <div className="flex items-center gap-2 px-3 py-2 bg-error/20 rounded-lg">
          <span className="w-2 h-2 bg-error rounded-full animate-pulse" />
          <span className="text-error font-bold text-sm">
            ROJA - VALE {actualPoints} PTS
          </span>
        </div>
      )}

      {/* Status indicator */}
      <div className="flex items-center gap-2 text-sm">
        <span className={`w-2 h-2 rounded-full ${isQuestionRevealed ? 'bg-success' : 'bg-text-secondary'}`} />
        <span className="text-text-secondary">
          {!isQuestionRevealed && 'Pregunta oculta'}
          {isQuestionRevealed && !isAnswerRevealed && 'Pregunta visible - Respuesta oculta'}
          {isAnswerRevealed && 'Pregunta y respuesta visibles'}
        </span>
      </div>

      {/* Question Content Preview */}
      <div className="bg-bg-card rounded-lg p-3 border border-surface space-y-3">
        {/* Image preview */}
        {currentQuestion.type === 'image' && currentQuestion.imageUrl && (
          <img
            src={currentQuestion.imageUrl}
            alt="Imagen de la pregunta"
            className="w-full h-32 object-contain rounded bg-bg-dark"
          />
        )}

        {/* Audio indicator */}
        {currentQuestion.type === 'audio' && currentQuestion.youtubeUrl && (
          <div className="flex items-center gap-2 p-2 bg-bg-dark rounded text-sm">
            <span>🎵</span>
            <span className="text-text-secondary truncate">Audio YouTube</span>
          </div>
        )}

        {/* Question text */}
        <div>
          <span className="text-xs text-text-secondary uppercase">Pregunta:</span>
          <p className="text-text-primary text-sm mt-1">{currentQuestion.text}</p>
        </div>

        {/* Answer */}
        <div className="pt-2 border-t border-surface">
          <span className="text-xs text-text-secondary uppercase">Respuesta:</span>
          <p className="text-success font-bold mt-1">{currentQuestion.answer}</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2">
        {!isQuestionRevealed && (
          <Button
            onClick={onRevealQuestion}
            className="w-full"
          >
            Revelar Pregunta
          </Button>
        )}

        {isQuestionRevealed && !isAnswerRevealed && (
          <Button
            onClick={onRevealAnswer}
            className="w-full"
          >
            Mostrar Respuesta
          </Button>
        )}

        {isAnswerRevealed && (
          <div className="space-y-2">
            <p className="text-text-secondary text-xs text-center">
              Asigna puntos al equipo ganador ↑
            </p>
            <Button
              onClick={() => {
                onMarkAsUsed();
                onCloseQuestion();
              }}
              className="w-full"
            >
              ✓ Completar y Volver
            </Button>
          </div>
        )}

        {/* Cancel button */}
        <Button
          onClick={onCloseQuestion}
          variant="ghost"
          className="w-full"
          size="sm"
        >
          Cancelar
        </Button>
      </div>
    </div>
  );
}
