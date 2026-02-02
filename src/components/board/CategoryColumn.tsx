'use client';

import { Category, Question } from '@/types';
import { QuestionCell } from './QuestionCell';

interface CategoryColumnProps {
  category: Category;
  questions: Question[];
  isGameMaster: boolean;
  onQuestionSelect?: (question: Question) => void;
}

export function CategoryColumn({
  category,
  questions,
  isGameMaster,
  onQuestionSelect,
}: CategoryColumnProps) {
  // Sort questions by points
  const sortedQuestions = [...questions].sort((a, b) => a.points - b.points);

  return (
    <div className="flex flex-col gap-3">
      {/* Category Header */}
      <div className="bg-primary-light rounded-lg py-3 px-2 text-center">
        <h3 className="text-sm md:text-base font-bold text-text-primary uppercase tracking-wider truncate">
          {category.name}
        </h3>
      </div>

      {/* Question Cells */}
      <div className="flex flex-col gap-3">
        {sortedQuestions.map((question) => (
          <QuestionCell
            key={question.id}
            question={question}
            isGameMaster={isGameMaster}
            onClick={() => onQuestionSelect?.(question)}
          />
        ))}
      </div>
    </div>
  );
}
