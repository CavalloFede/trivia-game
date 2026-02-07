'use client';

import { useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useCategoryStore, useQuestionStore, useGameStore, useTeamStore } from '@/stores';
import { Question } from '@/types';
import { GameBoard } from '@/components/board';
import { ControlPanel, TeamScores } from '@/components/control';
import { Button } from '@/components/ui';

export default function ControlPage() {
  const { categories } = useCategoryStore();
  const { questions, markAsUsed } = useQuestionStore();
  const {
    currentQuestion,
    isQuestionRevealed,
    isAnswerRevealed,
    isAudioPlaying,
    selectQuestion,
    revealQuestion,
    revealAnswer,
    closeQuestion,
    startGame,
    gameStarted,
    playAudio,
    pauseAudio,
  } = useGameStore();
  const { teams, addTeam, updateTeam, deleteTeam, addScore } = useTeamStore();

  // Start game on mount
  useEffect(() => {
    if (!gameStarted) {
      startGame();
    }
  }, [gameStarted, startGame]);

  // Get current category
  const currentCategory = currentQuestion
    ? categories.find((c) => c.id === currentQuestion.categoryId) || null
    : null;

  // Handle question selection
  const handleQuestionSelect = useCallback(
    (question: Question) => {
      if (!question.isUsed) {
        selectQuestion(question);
      }
    },
    [selectQuestion]
  );

  // Handle score change
  const handleScoreChange = useCallback(
    (teamId: string, points: number) => {
      addScore(teamId, points);
    },
    [addScore]
  );

  // Handle mark as used
  const handleMarkAsUsed = useCallback(() => {
    if (currentQuestion) {
      markAsUsed(currentQuestion.id);
    }
  }, [currentQuestion, markAsUsed]);

  // Open player view in new window
  const openPlayerView = () => {
    window.open('/play', 'trivia-player', 'width=1280,height=800');
  };

  return (
    <div className="min-h-screen bg-bg-dark">
      {/* Header */}
      <header className="border-b border-surface">
        <div className="max-w-full mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/setup"
              className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <Link href="/" className="text-xl font-bold text-secondary hover:text-secondary/80 transition-colors">
              TRIVIA MASTER
            </Link>
            <span className="text-text-secondary">|</span>
            <span className="text-text-secondary">Panel de Control</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/setup">
              <Button variant="ghost" size="sm">
                Editar Juego
              </Button>
            </Link>
            <Link href="/play" target="_blank">
              <Button variant="secondary" size="sm">
                Ver Tablero
              </Button>
            </Link>
            <Button onClick={openPlayerView} size="sm">
              Nueva Ventana Jugadores
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex h-[calc(100vh-57px)]">
        {/* Left Side - Game Board */}
        <div className="flex-1 p-6 overflow-auto">
          <GameBoard
            categories={categories}
            questions={questions}
            isGameMaster={true}
            onQuestionSelect={handleQuestionSelect}
          />
        </div>

        {/* Right Side - Control Panel */}
        <div className="w-80 border-l border-surface p-4 overflow-auto space-y-6">
          {/* Team Scores */}
          <TeamScores
            teams={teams}
            currentPoints={currentQuestion?.points}
            isRedQuestion={currentQuestion?.isRed}
            onAddTeam={addTeam}
            onUpdateTeam={updateTeam}
            onDeleteTeam={deleteTeam}
            onScoreChange={handleScoreChange}
          />

          {/* Control Panel */}
          <ControlPanel
            currentQuestion={currentQuestion}
            currentCategory={currentCategory}
            isQuestionRevealed={isQuestionRevealed}
            isAnswerRevealed={isAnswerRevealed}
            isAudioPlaying={isAudioPlaying}
            onRevealQuestion={revealQuestion}
            onRevealAnswer={revealAnswer}
            onCloseQuestion={closeQuestion}
            onMarkAsUsed={handleMarkAsUsed}
            onPlayAudio={playAudio}
            onPauseAudio={pauseAudio}
          />
        </div>
      </main>

      {/* GM no ve overlay - controla todo desde el panel lateral */}
    </div>
  );
}
