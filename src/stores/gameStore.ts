import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Question, GameStore } from '@/types';

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      gameStarted: false,
      currentQuestion: null,
      isQuestionRevealed: false,
      isAnswerRevealed: false,
      isAudioPlaying: false,

      startGame: () => {
        set({ gameStarted: true });
      },

      endGame: () => {
        set({
          gameStarted: false,
          currentQuestion: null,
          isQuestionRevealed: false,
          isAnswerRevealed: false,
          isAudioPlaying: false,
        });
      },

      selectQuestion: (question: Question) => {
        set({
          currentQuestion: question,
          isQuestionRevealed: false,
          isAnswerRevealed: false,
          isAudioPlaying: false,
        });
      },

      revealQuestion: () => {
        set({ isQuestionRevealed: true });
      },

      revealAnswer: () => {
        set({ isAnswerRevealed: true, isAudioPlaying: false });
      },

      closeQuestion: () => {
        set({
          currentQuestion: null,
          isQuestionRevealed: false,
          isAnswerRevealed: false,
          isAudioPlaying: false,
        });
      },

      resetGame: () => {
        set({
          gameStarted: false,
          currentQuestion: null,
          isQuestionRevealed: false,
          isAnswerRevealed: false,
          isAudioPlaying: false,
        });
      },

      playAudio: () => {
        set({ isAudioPlaying: true });
      },

      pauseAudio: () => {
        set({ isAudioPlaying: false });
      },

      toggleAudio: () => {
        set({ isAudioPlaying: !get().isAudioPlaying });
      },
    }),
    {
      name: 'trivia-game',
    }
  )
);
