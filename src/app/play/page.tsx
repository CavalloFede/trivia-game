'use client';

import { useEffect, useState, useCallback } from 'react';
import { useCategoryStore, useQuestionStore, useGameStore, useTeamStore } from '@/stores';
import { GameBoard } from '@/components/board';
import { QuestionReveal } from '@/components/question';
import { TEAM_COLORS } from '@/types';

export default function PlayPage() {
  const { categories } = useCategoryStore();
  const { questions } = useQuestionStore();
  const { teams } = useTeamStore();
  const { currentQuestion, isQuestionRevealed, isAnswerRevealed, isAudioPlaying } = useGameStore();

  const [isFullscreen, setIsFullscreen] = useState(false);

  // Sync state from localStorage (when GM makes changes)
  const syncState = useCallback(() => {
    useCategoryStore.persist.rehydrate();
    useQuestionStore.persist.rehydrate();
    useGameStore.persist.rehydrate();
    useTeamStore.persist.rehydrate();
  }, []);

  // Listen for storage events to sync with GM control panel
  useEffect(() => {
    // Initial sync
    syncState();

    // Listen for changes
    const handleStorage = (e: StorageEvent) => {
      if (e.key?.startsWith('trivia-')) {
        syncState();
      }
    };

    // Also poll periodically for same-window updates
    const interval = setInterval(syncState, 500);

    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('storage', handleStorage);
      clearInterval(interval);
    };
  }, [syncState]);

  // Listen for fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.error('Fullscreen error:', err);
    }
  };

  // Get current question category
  const currentCategory = currentQuestion
    ? categories.find((c) => c.id === currentQuestion.categoryId)
    : null;

  return (
    <div className="min-h-screen bg-bg-dark flex flex-col">
      {/* Header - Vista limpia para jugadores */}
      <header className="border-b border-surface py-4 px-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl md:text-4xl font-bold text-secondary tracking-wider">
            TRIVIA NIGHT
          </h1>
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-lg bg-surface hover:bg-primary-light transition-colors"
            title={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
          >
            <svg className="w-6 h-6 text-text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isFullscreen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5l5.25 5.25" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-auto">
        {/* Question Reveal Overlay */}
        {currentQuestion && isQuestionRevealed && currentCategory && (
          <QuestionReveal
            question={currentQuestion}
            category={currentCategory}
            showAnswer={isAnswerRevealed}
            isGameMaster={false}
            playAudio={isAudioPlaying}
          />
        )}

        {/* Game Board */}
        <GameBoard
          categories={categories}
          questions={questions}
          isGameMaster={false}
        />
      </main>

      {/* Team Scores Footer */}
      {teams.length > 0 && (
        <footer className="border-t border-surface py-4 px-6 bg-bg-card">
          <div className="flex items-center justify-center gap-8 flex-wrap">
            {teams.map((team) => (
              <div
                key={team.id}
                className="flex items-center gap-3 bg-bg-dark px-4 py-2 rounded-lg"
              >
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: TEAM_COLORS[team.color] }}
                />
                <span className="text-text-primary font-medium">{team.name}</span>
                <span className="text-secondary font-bold text-2xl">{team.score}</span>
                <span className="text-text-secondary text-sm">pts</span>
              </div>
            ))}
          </div>
        </footer>
      )}
    </div>
  );
}
