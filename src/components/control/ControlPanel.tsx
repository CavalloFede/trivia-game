'use client';

import { useState, useEffect, useRef } from 'react';
import { Question, Category } from '@/types';
import { Button } from '@/components/ui';

interface ControlPanelProps {
  currentQuestion: Question | null;
  currentCategory: Category | null;
  isQuestionRevealed: boolean;
  isAnswerRevealed: boolean;
  isAudioPlaying: boolean;
  onRevealQuestion: () => void;
  onRevealAnswer: () => void;
  onCloseQuestion: () => void;
  onMarkAsUsed: () => void;
  onPlayAudio: () => void;
  onPauseAudio: () => void;
}

export function ControlPanel({
  currentQuestion,
  currentCategory,
  isQuestionRevealed,
  isAnswerRevealed,
  isAudioPlaying,
  onRevealQuestion,
  onRevealAnswer,
  onCloseQuestion,
  onMarkAsUsed,
  onPlayAudio,
  onPauseAudio,
}: ControlPanelProps) {
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Handle audio timer
  useEffect(() => {
    if (isAudioPlaying && currentQuestion?.type === 'audio' && currentQuestion.audioDuration) {
      // Start timer if not already running
      if (timeRemaining === null) {
        setTimeRemaining(currentQuestion.audioDuration);
      }

      timerRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev === null || prev <= 1) {
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      // Clear timer when paused
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isAudioPlaying, currentQuestion]);

  // Auto-pause when timer reaches 0
  useEffect(() => {
    if (timeRemaining === 0 && isAudioPlaying) {
      onPauseAudio();
    }
  }, [timeRemaining, isAudioPlaying, onPauseAudio]);

  // Reset timer when question changes
  useEffect(() => {
    setTimeRemaining(null);
  }, [currentQuestion?.id]);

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

  const isAudioQuestion = currentQuestion.type === 'audio' && currentQuestion.youtubeUrl;
  const audioDuration = currentQuestion.audioDuration || 30;

  const handleResetTimer = () => {
    setTimeRemaining(audioDuration);
  };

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

      {/* Audio Controls */}
      {isAudioQuestion && isQuestionRevealed && !isAnswerRevealed && (
        <div className="bg-bg-card rounded-lg p-3 border border-surface">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-text-primary">🎵 Control de Audio</span>
            <span className="text-xs text-text-secondary">{audioDuration}s configurado</span>
          </div>

          {/* Timer display */}
          <div className="text-center mb-3">
            <span className={`text-4xl font-bold ${timeRemaining !== null && timeRemaining <= 5 ? 'text-error' : 'text-secondary'}`}>
              {timeRemaining !== null ? timeRemaining : audioDuration}
            </span>
            <span className="text-text-secondary text-lg ml-1">s</span>
          </div>

          {/* Progress bar */}
          <div className="w-full h-2 bg-surface rounded-full mb-3 overflow-hidden">
            <div
              className="h-full bg-secondary transition-all duration-1000"
              style={{
                width: `${((timeRemaining ?? audioDuration) / audioDuration) * 100}%`,
              }}
            />
          </div>

          {/* Controls */}
          <div className="flex gap-2">
            <Button
              onClick={isAudioPlaying ? onPauseAudio : onPlayAudio}
              className="flex-1"
              variant={isAudioPlaying ? 'secondary' : 'primary'}
            >
              {isAudioPlaying ? '⏸ Pausar' : '▶ Reproducir'}
            </Button>
            <Button
              onClick={handleResetTimer}
              variant="ghost"
              size="sm"
              title="Reiniciar timer"
            >
              ↻
            </Button>
          </div>
        </div>
      )}

      {/* Question Content Preview */}
      <div className="bg-bg-card rounded-lg p-3 border border-surface space-y-3">
        {/* Image preview */}
        {currentQuestion.type === 'image' && currentQuestion.imageUrls && currentQuestion.imageUrls.length > 0 && (
          <div className="grid grid-cols-2 gap-1">
            {currentQuestion.imageUrls.map((url, index) => (
              <img
                key={index}
                src={url}
                alt={`Imagen ${index + 1}`}
                className="w-full h-16 object-cover rounded bg-bg-dark"
              />
            ))}
          </div>
        )}

        {/* Audio indicator */}
        {currentQuestion.type === 'audio' && currentQuestion.youtubeUrl && (
          <div className="flex items-center gap-2 p-2 bg-bg-dark rounded text-sm">
            <span>🎵</span>
            <span className="text-text-secondary truncate">Audio YouTube ({audioDuration}s)</span>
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
