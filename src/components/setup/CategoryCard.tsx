'use client';

import { useState } from 'react';
import { Category } from '@/types';
import { Button, Input } from '@/components/ui';
import { cn } from '@/lib/utils';

interface CategoryCardProps {
  category: Category;
  isSelected: boolean;
  questionCount: number;
  onSelect: () => void;
  onUpdate: (name: string) => void;
  onDelete: () => void;
}

export function CategoryCard({
  category,
  isSelected,
  questionCount,
  onSelect,
  onUpdate,
  onDelete,
}: CategoryCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(category.name);

  const handleSave = () => {
    if (editName.trim()) {
      onUpdate(editName.trim());
      setIsEditing(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setEditName(category.name);
      setIsEditing(false);
    }
  };

  return (
    <div
      className={cn(
        'relative p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer',
        isSelected
          ? 'border-secondary bg-bg-card shadow-lg shadow-secondary/20'
          : 'border-surface bg-bg-card hover:border-primary-light'
      )}
      onClick={() => !isEditing && onSelect()}
    >
      {isEditing ? (
        <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
          <Input
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            className="flex-1"
          />
          <Button size="sm" onClick={handleSave}>
            Guardar
          </Button>
        </div>
      ) : (
        <>
          <h3 className="text-lg font-semibold text-text-primary uppercase tracking-wide">
            {category.name}
          </h3>
          <p className="text-sm text-text-secondary mt-1">
            {questionCount} pregunta{questionCount !== 1 ? 's' : ''}
          </p>

          {/* Action buttons */}
          <div
            className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => {
                setEditName(category.name);
                setIsEditing(true);
              }}
              className="p-1.5 rounded-lg text-text-secondary hover:text-secondary hover:bg-surface transition-colors"
              title="Editar"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
            <button
              onClick={onDelete}
              className="p-1.5 rounded-lg text-text-secondary hover:text-error hover:bg-surface transition-colors"
              title="Eliminar"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
