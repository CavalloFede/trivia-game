import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Question, GameStore } from '@/types';

export const useGameStore = create<GameStore>()(
  persist(
    (set) => ({
      gameStarted: false,
      currentQuestion: null,
      isQuestionRevealed: false,
      isAnswerRevealed: false,

      startGame: () => {
        set({ gameStarted: true });
      },

      endGame: () => {
        set({
          gameStarted: false,
          currentQuestion: null,
          isQuestionRevealed: false,
          isAnswerRevealed: false,
        });
      },

      selectQuestion: (question: Question) => {
        set({
          currentQuestion: question,
          isQuestionRevealed: false,
          isAnswerRevealed: false,
        });
      },

      revealQuestion: () => {
        set({ isQuestionRevealed: true });
      },

      revealAnswer: () => {
        set({ isAnswerRevealed: true });
      },

      closeQuestion: () => {
        set({
          currentQuestion: null,
          isQuestionRevealed: false,
          isAnswerRevealed: false,
        });
      },

      resetGame: () => {
        set({
          gameStarted: false,
          currentQuestion: null,
          isQuestionRevealed: false,
          isAnswerRevealed: false,
        });
      },
    }),
    {
      name: 'trivia-game',
    }
  )
);
