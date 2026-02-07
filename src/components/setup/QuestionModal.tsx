'use client';

import { useState } from 'react';
import { Question, QuestionType, DEFAULT_POINT_VALUES } from '@/types';
import { Modal, Input, Textarea, Button, Toggle, Select } from '@/components/ui';
import { ImageUploader } from './ImageUploader';
import { extractYouTubeId } from '@/lib/utils';

interface QuestionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (question: Omit<Question, 'id' | 'isUsed'>) => void;
  categoryId: string;
  editQuestion?: Question;
}

// Inner component that receives initial values as props
function QuestionForm({
  onClose,
  onSave,
  categoryId,
  editQuestion,
}: Omit<QuestionModalProps, 'isOpen'>) {
  const [text, setText] = useState(editQuestion?.text ?? '');
  const [answer, setAnswer] = useState(editQuestion?.answer ?? '');
  const [points, setPoints] = useState(editQuestion?.points ?? 100);
  const [isRed, setIsRed] = useState(editQuestion?.isRed ?? false);
  const [type, setType] = useState<QuestionType>(editQuestion?.type ?? 'text');
  const [imageUrls, setImageUrls] = useState<string[] | undefined>(editQuestion?.imageUrls);
  const [youtubeUrl, setYoutubeUrl] = useState(editQuestion?.youtubeUrl ?? '');
  const [audioDuration, setAudioDuration] = useState<15 | 30 | 45>(editQuestion?.audioDuration ?? 30);
  const [youtubeError, setYoutubeError] = useState<string | null>(null);

  const validateYouTubeUrl = (url: string) => {
    if (!url) return true;
    const videoId = extractYouTubeId(url);
    if (!videoId) {
      setYoutubeError('URL de YouTube invalida');
      return false;
    }
    setYoutubeError(null);
    return true;
  };

  const handleSave = () => {
    if (!text.trim() || !answer.trim()) return;
    if (type === 'audio' && !validateYouTubeUrl(youtubeUrl)) return;

    onSave({
      categoryId,
      text: text.trim(),
      answer: answer.trim(),
      points,
      isRed,
      type,
      imageUrls: type === 'image' ? imageUrls : undefined,
      youtubeUrl: type === 'audio' ? youtubeUrl : undefined,
      audioDuration: type === 'audio' ? audioDuration : undefined,
    });

    onClose();
  };

  const isValid = text.trim() && answer.trim() &&
    (type !== 'image' || (imageUrls && imageUrls.length > 0)) &&
    (type !== 'audio' || (youtubeUrl && !youtubeError));

  return (
    <div className="space-y-5">
      {/* Points and Red toggle row */}
      <div className="flex gap-4 items-end">
        <div className="flex-1">
          <Select
            label="Puntos"
            value={points.toString()}
            onChange={(e) => setPoints(Number(e.target.value))}
            options={DEFAULT_POINT_VALUES.map((v) => ({
              value: v.toString(),
              label: `${v} puntos`,
            }))}
          />
        </div>
        <div className="flex-1 pb-2">
          <Toggle
            checked={isRed}
            onChange={setIsRed}
            label="Pregunta Roja"
            description="x2 puntos (oculto a jugadores)"
            color="red"
          />
        </div>
      </div>

      {/* Question text */}
      <Textarea
        label="Pregunta"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Escribe la pregunta..."
        rows={3}
      />

      {/* Answer */}
      <Input
        label="Respuesta"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="La respuesta correcta..."
      />

      {/* Content type selector */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-text-secondary">
          Tipo de contenido
        </label>
        <div className="flex gap-3">
          {[
            { value: 'text', label: 'Solo texto', icon: '📝' },
            { value: 'image', label: 'Texto + Imagen', icon: '🖼️' },
            { value: 'audio', label: 'Texto + Audio', icon: '🎵' },
          ].map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setType(option.value as QuestionType)}
              className={`flex-1 p-3 rounded-lg border-2 transition-all ${
                type === option.value
                  ? 'border-secondary bg-secondary/10'
                  : 'border-surface hover:border-primary-light'
              }`}
            >
              <div className="text-2xl mb-1">{option.icon}</div>
              <div className="text-sm text-text-primary">{option.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Conditional content based on type */}
      {type === 'image' && (
        <ImageUploader value={imageUrls} onChange={setImageUrls} maxImages={4} />
      )}

      {type === 'audio' && (
        <div className="space-y-4">
          <Input
            label="URL de YouTube"
            value={youtubeUrl}
            onChange={(e) => {
              setYoutubeUrl(e.target.value);
              if (e.target.value) validateYouTubeUrl(e.target.value);
            }}
            placeholder="https://www.youtube.com/watch?v=..."
            error={youtubeError || undefined}
          />

          {/* Audio Duration Selector */}
          <div>
            <label className="text-sm font-medium text-text-secondary mb-2 block">
              Duracion del audio
            </label>
            <div className="flex gap-2">
              {[15, 30, 45].map((duration) => (
                <button
                  key={duration}
                  type="button"
                  onClick={() => setAudioDuration(duration as 15 | 30 | 45)}
                  className={`flex-1 py-2 px-3 rounded-lg border-2 transition-all text-sm font-medium ${
                    audioDuration === duration
                      ? 'border-secondary bg-secondary/10 text-secondary'
                      : 'border-surface text-text-secondary hover:border-primary-light'
                  }`}
                >
                  {duration} seg
                </button>
              ))}
            </div>
          </div>

          {youtubeUrl && !youtubeError && (
            <p className="text-xs text-text-secondary">
              El GM controla play/pause durante el juego
            </p>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 justify-end pt-4 border-t border-surface">
        <Button variant="secondary" onClick={onClose}>
          Cancelar
        </Button>
        <Button onClick={handleSave} disabled={!isValid}>
          {editQuestion ? 'Guardar Cambios' : 'Crear Pregunta'}
        </Button>
      </div>
    </div>
  );
}

// Wrapper component that uses key to reset form state
export function QuestionModal({
  isOpen,
  onClose,
  onSave,
  categoryId,
  editQuestion,
}: QuestionModalProps) {
  if (!isOpen) return null;

  // Key changes when editQuestion changes, causing form to remount with new initial values
  const formKey = editQuestion?.id ?? 'new';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editQuestion ? 'Editar Pregunta' : 'Nueva Pregunta'}
      size="lg"
    >
      <QuestionForm
        key={formKey}
        onClose={onClose}
        onSave={onSave}
        categoryId={categoryId}
        editQuestion={editQuestion}
      />
    </Modal>
  );
}
