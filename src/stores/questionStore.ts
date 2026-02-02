import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Question, QuestionStore } from '@/types';
import { generateId } from '@/lib/utils';

export const useQuestionStore = create<QuestionStore>()(
  persist(
    (set, get) => ({
      questions: [],

      addQuestion: (questionData: Omit<Question, 'id' | 'isUsed'>) => {
        const newQuestion: Question = {
          ...questionData,
          id: generateId(),
          isUsed: false,
        };

        set({ questions: [...get().questions, newQuestion] });
      },

      updateQuestion: (id: string, data: Partial<Question>) => {
        set({
          questions: get().questions.map((q) =>
            q.id === id ? { ...q, ...data } : q
          ),
        });
      },

      deleteQuestion: (id: string) => {
        set({
          questions: get().questions.filter((q) => q.id !== id),
        });
      },

      markAsUsed: (id: string) => {
        set({
          questions: get().questions.map((q) =>
            q.id === id ? { ...q, isUsed: true } : q
          ),
        });
      },

      resetAllQuestions: () => {
        set({
          questions: get().questions.map((q) => ({ ...q, isUsed: false })),
        });
      },

      getQuestionsByCategory: (categoryId: string) => {
        return get()
          .questions.filter((q) => q.categoryId === categoryId)
          .sort((a, b) => a.points - b.points);
      },
    }),
    {
      name: 'trivia-questions',
    }
  )
);
