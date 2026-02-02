'use client';

import { Question, Category } from '@/types';
import { Button } from '@/components/ui';
import { QuestionCard } from './QuestionCard';

interface QuestionListProps {
  category: Category;
  questions: Question[];
  onAddQuestion: () => void;
  onEditQuestion: (question: Question) => void;
  onDeleteQuestion: (id: string) => void;
}

export function QuestionList({
  category,
  questions,
  onAddQuestion,
  onEditQuestion,
  onDeleteQuestion,
}: QuestionListProps) {
  const sortedQuestions = [...questions].sort((a, b) => a.points - b.points);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-text-primary">
          Preguntas: <span className="text-secondary">{category.name}</span>
        </h2>
        <Button onClick={onAddQuestion} size="sm">
          + Nueva Pregunta
        </Button>
      </div>

      {questions.length === 0 ? (
        <div className="text-center py-12 text-text-secondary">
          <div className="text-4xl mb-3">📝</div>
          <p>No hay preguntas en esta categoria</p>
          <p className="text-sm mt-1">Agrega preguntas con diferentes puntajes</p>
        </div>
      ) : (
        <div className="space-y-3">
          {sortedQuestions.map((question) => (
            <QuestionCard
              key={question.id}
              question={question}
              onEdit={() => onEditQuestion(question)}
              onDelete={() => onDeleteQuestion(question.id)}
            />
          ))}
        </div>
      )}

      {/* Points summary */}
      {questions.length > 0 && (
        <div className="flex gap-4 text-sm text-text-secondary pt-4 border-t border-surface">
          <span>{questions.length} pregunta{questions.length !== 1 ? 's' : ''}</span>
          <span>|</span>
          <span>{questions.filter((q) => q.isRed).length} roja{questions.filter((q) => q.isRed).length !== 1 ? 's' : ''}</span>
          <span>|</span>
          <span>Total: {questions.reduce((sum, q) => sum + q.points, 0)} pts</span>
        </div>
      )}
    </div>
  );
}
