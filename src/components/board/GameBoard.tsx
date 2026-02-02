'use client';

import { Category, Question } from '@/types';
import { CategoryColumn } from './CategoryColumn';

interface GameBoardProps {
  categories: Category[];
  questions: Question[];
  isGameMaster: boolean;
  onQuestionSelect?: (question: Question) => void;
}

export function GameBoard({
  categories,
  questions,
  isGameMaster,
  onQuestionSelect,
}: GameBoardProps) {
  // Sort categories by order
  const sortedCategories = [...categories].sort((a, b) => a.order - b.order);

  // Get questions by category
  const getQuestionsForCategory = (categoryId: string) => {
    return questions.filter((q) => q.categoryId === categoryId);
  };

  if (categories.length === 0) {
    return (
      <div className="flex items-center justify-center h-96 text-text-secondary">
        <div className="text-center">
          <div className="text-6xl mb-4">🎮</div>
          <p className="text-xl">No hay categorias configuradas</p>
          <p className="text-sm mt-2">Ve a Setup para crear el juego</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="grid gap-4"
      style={{
        gridTemplateColumns: `repeat(${Math.min(categories.length, 6)}, minmax(0, 1fr))`,
      }}
    >
      {sortedCategories.map((category) => (
        <CategoryColumn
          key={category.id}
          category={category}
          questions={getQuestionsForCategory(category.id)}
          isGameMaster={isGameMaster}
          onQuestionSelect={onQuestionSelect}
        />
      ))}
    </div>
  );
}
