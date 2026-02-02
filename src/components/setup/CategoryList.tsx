'use client';

import { useState } from 'react';
import { Category } from '@/types';
import { Button, Input, Modal } from '@/components/ui';
import { CategoryCard } from './CategoryCard';

interface CategoryListProps {
  categories: Category[];
  selectedCategoryId: string | null;
  questionCounts: Record<string, number>;
  onSelect: (categoryId: string) => void;
  onAdd: (name: string) => void;
  onUpdate: (id: string, name: string) => void;
  onDelete: (id: string) => void;
}

export function CategoryList({
  categories,
  selectedCategoryId,
  questionCounts,
  onSelect,
  onAdd,
  onUpdate,
  onDelete,
}: CategoryListProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');

  const handleAdd = () => {
    if (newCategoryName.trim()) {
      onAdd(newCategoryName.trim());
      setNewCategoryName('');
      setIsModalOpen(false);
    }
  };

  const canAddMore = categories.length < 6;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-text-primary">Categorias</h2>
        <Button
          onClick={() => setIsModalOpen(true)}
          disabled={!canAddMore}
          size="sm"
        >
          + Nueva Categoria
        </Button>
      </div>

      {categories.length === 0 ? (
        <div className="text-center py-8 text-text-secondary">
          <p>No hay categorias creadas</p>
          <p className="text-sm mt-1">Crea tu primera categoria para comenzar</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {categories
            .sort((a, b) => a.order - b.order)
            .map((category) => (
              <div key={category.id} className="group">
                <CategoryCard
                  category={category}
                  isSelected={selectedCategoryId === category.id}
                  questionCount={questionCounts[category.id] || 0}
                  onSelect={() => onSelect(category.id)}
                  onUpdate={(name) => onUpdate(category.id, name)}
                  onDelete={() => onDelete(category.id)}
                />
              </div>
            ))}
        </div>
      )}

      {!canAddMore && (
        <p className="text-sm text-text-secondary text-center">
          Maximo 6 categorias permitidas
        </p>
      )}

      {/* Modal para nueva categoria */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setNewCategoryName('');
        }}
        title="Nueva Categoria"
        size="sm"
      >
        <div className="space-y-4">
          <Input
            label="Nombre de la categoria"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            placeholder="Ej: Historia, Ciencia, Musica..."
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            autoFocus
          />
          <div className="flex gap-3 justify-end">
            <Button
              variant="secondary"
              onClick={() => {
                setIsModalOpen(false);
                setNewCategoryName('');
              }}
            >
              Cancelar
            </Button>
            <Button onClick={handleAdd} disabled={!newCategoryName.trim()}>
              Crear
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
