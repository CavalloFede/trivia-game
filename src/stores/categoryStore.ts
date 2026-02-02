import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Category, CategoryStore } from '@/types';
import { generateId } from '@/lib/utils';

export const useCategoryStore = create<CategoryStore>()(
  persist(
    (set, get) => ({
      categories: [],

      addCategory: (name: string) => {
        const categories = get().categories;
        if (categories.length >= 6) return; // Max 6 categories

        const newCategory: Category = {
          id: generateId(),
          name,
          order: categories.length,
        };

        set({ categories: [...categories, newCategory] });
      },

      updateCategory: (id: string, name: string) => {
        set({
          categories: get().categories.map((cat) =>
            cat.id === id ? { ...cat, name } : cat
          ),
        });
      },

      deleteCategory: (id: string) => {
        set({
          categories: get()
            .categories.filter((cat) => cat.id !== id)
            .map((cat, index) => ({ ...cat, order: index })),
        });
      },

      reorderCategories: (categories: Category[]) => {
        set({ categories });
      },
    }),
    {
      name: 'trivia-categories',
    }
  )
);
