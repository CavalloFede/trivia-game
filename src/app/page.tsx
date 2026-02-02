'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { useCategoryStore, useQuestionStore, useTeamStore } from '@/stores';
import { Button } from '@/components/ui';

export default function Home() {
  const { categories } = useCategoryStore();
  const { questions } = useQuestionStore();
  const { teams } = useTeamStore();

  // Derived state - no need for useEffect
  const hasSavedGame = useMemo(
    () => categories.length > 0 || questions.length > 0,
    [categories.length, questions.length]
  );

  const handleReset = () => {
    if (confirm('¿Estas seguro? Esto eliminara todas las categorias, preguntas y equipos.')) {
      localStorage.removeItem('trivia-categories');
      localStorage.removeItem('trivia-questions');
      localStorage.removeItem('trivia-teams');
      localStorage.removeItem('trivia-game');
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-bg-dark flex flex-col items-center justify-center p-8">
      {/* Logo/Title */}
      <div className="text-center mb-12">
        <h1 className="text-6xl md:text-7xl font-bold text-secondary mb-4 tracking-wider">
          TRIVIA
        </h1>
        <h2 className="text-4xl md:text-5xl font-bold text-primary-light mb-2">
          MASTER
        </h2>
        <p className="text-text-secondary text-lg">
          Dashboard para Game Master
        </p>
      </div>

      {/* Main Actions */}
      <div className="flex flex-col gap-4 w-full max-w-sm">
        <Link href="/setup" className="w-full">
          <Button size="lg" className="w-full text-lg py-4">
            {hasSavedGame ? 'Editar Juego' : 'Crear Nuevo Juego'}
          </Button>
        </Link>

        {hasSavedGame && (
          <>
            <Link href="/control" className="w-full">
              <Button variant="secondary" size="lg" className="w-full text-lg py-4">
                Continuar Juego
              </Button>
            </Link>

            <button
              onClick={handleReset}
              className="text-text-secondary hover:text-error text-sm mt-4 transition-colors"
            >
              Reiniciar todo
            </button>
          </>
        )}
      </div>

      {/* Stats */}
      {hasSavedGame && (
        <div className="mt-12 flex gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-secondary">{categories.length}</div>
            <div className="text-text-secondary text-sm">Categorias</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-secondary">{questions.length}</div>
            <div className="text-text-secondary text-sm">Preguntas</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-secondary">{teams.length}</div>
            <div className="text-text-secondary text-sm">Equipos</div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="absolute bottom-6 text-text-secondary text-sm">
        Trivia estilo Jeopardy
      </footer>
    </div>
  );
}
