'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useCategoryStore, useQuestionStore } from '@/stores';
import { Question } from '@/types';
import { CategoryList } from '@/components/setup/CategoryList';
import { QuestionList } from '@/components/setup/QuestionList';
import { QuestionModal } from '@/components/setup/QuestionModal';
import { Button } from '@/components/ui';

export default function SetupPage() {
  const { categories, addCategory, updateCategory, deleteCategory } = useCategoryStore();
  const { questions, addQuestion, updateQuestion, deleteQuestion, getQuestionsByCategory } = useQuestionStore();

  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<Question | undefined>();

  // Calculate question counts per category
  const questionCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    categories.forEach((cat) => {
      counts[cat.id] = questions.filter((q) => q.categoryId === cat.id).length;
    });
    return counts;
  }, [categories, questions]);

  // Get questions for selected category
  const selectedCategoryQuestions = useMemo(() => {
    if (!selectedCategoryId) return [];
    return questions
      .filter((q) => q.categoryId === selectedCategoryId)
      .sort((a, b) => a.points - b.points);
  }, [selectedCategoryId, questions]);

  const selectedCategory = categories.find((c) => c.id === selectedCategoryId);

  const handleDeleteCategory = (id: string) => {
    const questionsInCategory = getQuestionsByCategory(id);
    questionsInCategory.forEach((q) => deleteQuestion(q.id));
    deleteCategory(id);
    if (selectedCategoryId === id) {
      setSelectedCategoryId(null);
    }
  };

  const handleAddQuestion = () => {
    setEditingQuestion(undefined);
    setIsQuestionModalOpen(true);
  };

  const handleEditQuestion = (question: Question) => {
    setEditingQuestion(question);
    setIsQuestionModalOpen(true);
  };

  const handleSaveQuestion = (questionData: Omit<Question, 'id' | 'isUsed'>) => {
    if (editingQuestion) {
      updateQuestion(editingQuestion.id, questionData);
    } else {
      addQuestion(questionData);
    }
  };

  const totalQuestions = questions.length;
  const canStartGame = categories.length >= 1 && totalQuestions >= 1;

  return (
    <div className="min-h-screen bg-bg-dark">
      {/* Header */}
      <header className="border-b border-surface">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-secondary">TRIVIA MASTER</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/play">
              <Button variant="secondary">
                Vista Previa
              </Button>
            </Link>
            <Link href="/control">
              <Button disabled={!canStartGame}>
                Iniciar Juego
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Categories Section */}
        <section className="bg-bg-card rounded-xl p-6 border border-surface">
          <CategoryList
            categories={categories}
            selectedCategoryId={selectedCategoryId}
            questionCounts={questionCounts}
            onSelect={setSelectedCategoryId}
            onAdd={addCategory}
            onUpdate={updateCategory}
            onDelete={handleDeleteCategory}
          />
        </section>

        {/* Questions Section */}
        {selectedCategoryId && selectedCategory && (
          <section className="bg-bg-card rounded-xl p-6 border border-surface">
            <QuestionList
              category={selectedCategory}
              questions={selectedCategoryQuestions}
              onAddQuestion={handleAddQuestion}
              onEditQuestion={handleEditQuestion}
              onDeleteQuestion={deleteQuestion}
            />
          </section>
        )}

        {/* Prompt to select category */}
        {!selectedCategoryId && categories.length > 0 && (
          <div className="text-center py-12 text-text-secondary">
            <p>Selecciona una categoria para ver y agregar preguntas</p>
          </div>
        )}

        {/* Stats */}
        <div className="flex gap-4 text-sm text-text-secondary">
          <span>{categories.length}/6 categorias</span>
          <span>|</span>
          <span>{totalQuestions} preguntas totales</span>
          <span>|</span>
          <span>{questions.filter((q) => q.isRed).length} preguntas rojas</span>
        </div>
      </main>

      {/* Question Modal */}
      {selectedCategoryId && (
        <QuestionModal
          isOpen={isQuestionModalOpen}
          onClose={() => {
            setIsQuestionModalOpen(false);
            setEditingQuestion(undefined);
          }}
          onSave={handleSaveQuestion}
          categoryId={selectedCategoryId}
          editQuestion={editingQuestion}
        />
      )}
    </div>
  );
}
