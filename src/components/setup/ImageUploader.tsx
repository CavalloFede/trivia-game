'use client';

import { useState, useRef, useCallback } from 'react';
import { cn } from '@/lib/utils';

interface ImageUploaderProps {
  value?: string[];
  onChange: (imageUrls: string[] | undefined) => void;
  maxImages?: number;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

export function ImageUploader({ value = [], onChange, maxImages = 4 }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback(
    (file: File) => {
      setError(null);

      if (!ALLOWED_TYPES.includes(file.type)) {
        setError('Formato no permitido. Usa JPG, PNG, GIF o WebP.');
        return;
      }

      if (file.size > MAX_FILE_SIZE) {
        setError('Imagen muy grande. Maximo 5MB.');
        return;
      }

      if (value.length >= maxImages) {
        setError(`Maximo ${maxImages} imagenes permitidas.`);
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        onChange([...value, result]);
      };
      reader.onerror = () => {
        setError('Error al leer la imagen.');
      };
      reader.readAsDataURL(file);
    },
    [onChange, value, maxImages]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const files = Array.from(e.dataTransfer.files);
      const remainingSlots = maxImages - value.length;

      files.slice(0, remainingSlots).forEach(processFile);
    },
    [processFile, maxImages, value.length]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const remainingSlots = maxImages - value.length;

    files.slice(0, remainingSlots).forEach(processFile);

    // Reset input
    if (inputRef.current) inputRef.current.value = '';
  };

  const handleRemove = (index: number) => {
    const newImages = value.filter((_, i) => i !== index);
    onChange(newImages.length > 0 ? newImages : undefined);
  };

  const canAddMore = value.length < maxImages;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-text-secondary">
          Imagenes ({value.length}/{maxImages})
        </label>
      </div>

      {/* Image previews */}
      {value.length > 0 && (
        <div className="grid grid-cols-2 gap-2">
          {value.map((imageUrl, index) => (
            <div key={index} className="relative group">
              <img
                src={imageUrl}
                alt={`Imagen ${index + 1}`}
                className="w-full h-24 object-cover rounded-lg bg-bg-dark border border-surface"
              />
              <button
                onClick={() => handleRemove(index)}
                className="absolute top-1 right-1 p-1 bg-error rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                title="Eliminar imagen"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <span className="absolute bottom-1 left-1 text-xs bg-black/50 text-white px-1 rounded">
                {index + 1}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Upload area */}
      {canAddMore && (
        <div
          onClick={handleClick}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={cn(
            'relative flex flex-col items-center justify-center gap-2 p-4 rounded-lg border-2 border-dashed cursor-pointer transition-colors',
            isDragging
              ? 'border-secondary bg-secondary/10'
              : 'border-surface hover:border-primary-light hover:bg-surface/50'
          )}
        >
          <svg
            className="w-8 h-8 text-text-secondary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 4v16m8-8H4"
            />
          </svg>
          <p className="text-sm text-text-secondary text-center">
            {value.length === 0
              ? 'Arrastra imagenes o haz click'
              : `Agregar mas (${maxImages - value.length} restantes)`
            }
          </p>
          <p className="text-xs text-text-secondary">JPG, PNG, GIF, WebP - Max 5MB c/u</p>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={ALLOWED_TYPES.join(',')}
        onChange={handleFileChange}
        multiple
        className="hidden"
      />

      {error && <p className="text-sm text-error">{error}</p>}
    </div>
  );
}
