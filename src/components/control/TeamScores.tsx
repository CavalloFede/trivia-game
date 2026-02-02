'use client';

import { useState } from 'react';
import { Team, TeamColor, TEAM_COLORS } from '@/types';
import { Button, Input, Modal } from '@/components/ui';
import { cn } from '@/lib/utils';

interface TeamScoresProps {
  teams: Team[];
  currentPoints?: number;
  isRedQuestion?: boolean;
  onAddTeam: (name: string, color: TeamColor) => void;
  onUpdateTeam: (id: string, data: Partial<Omit<Team, 'id'>>) => void;
  onDeleteTeam: (id: string) => void;
  onScoreChange: (teamId: string, points: number) => void;
}

const AVAILABLE_COLORS: { value: TeamColor; label: string }[] = [
  { value: 'blue', label: 'Azul' },
  { value: 'green', label: 'Verde' },
  { value: 'yellow', label: 'Amarillo' },
  { value: 'red', label: 'Rojo' },
  { value: 'purple', label: 'Morado' },
  { value: 'orange', label: 'Naranja' },
];

export function TeamScores({
  teams,
  currentPoints,
  isRedQuestion,
  onAddTeam,
  onUpdateTeam,
  onDeleteTeam,
  onScoreChange,
}: TeamScoresProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTeam, setEditingTeam] = useState<Team | null>(null);
  const [teamName, setTeamName] = useState('');
  const [teamColor, setTeamColor] = useState<TeamColor>('blue');

  const usedColors = teams.map((t) => t.color);
  const availableColors = AVAILABLE_COLORS.filter((c) => !usedColors.includes(c.value) || c.value === editingTeam?.color);

  const handleOpenModal = (team?: Team) => {
    if (team) {
      setEditingTeam(team);
      setTeamName(team.name);
      setTeamColor(team.color);
    } else {
      setEditingTeam(null);
      setTeamName('');
      setTeamColor(availableColors[0]?.value || 'blue');
    }
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!teamName.trim()) return;

    if (editingTeam) {
      onUpdateTeam(editingTeam.id, { name: teamName.trim(), color: teamColor });
    } else {
      onAddTeam(teamName.trim(), teamColor);
    }

    setIsModalOpen(false);
    setTeamName('');
    setEditingTeam(null);
  };

  const actualPoints = currentPoints ? (isRedQuestion ? currentPoints * 2 : currentPoints) : 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-text-primary">Equipos</h3>
        <Button
          size="sm"
          onClick={() => handleOpenModal()}
          disabled={teams.length >= 6}
        >
          + Equipo
        </Button>
      </div>

      {teams.length === 0 ? (
        <p className="text-text-secondary text-sm text-center py-4">
          No hay equipos. Agrega al menos uno para comenzar.
        </p>
      ) : (
        <div className="space-y-3">
          {teams.map((team) => (
            <div
              key={team.id}
              className="bg-bg-dark rounded-lg p-3 border border-surface"
            >
              <div className="flex items-center gap-3">
                {/* Color indicator */}
                <div
                  className="w-4 h-4 rounded-full flex-shrink-0"
                  style={{ backgroundColor: TEAM_COLORS[team.color] }}
                />

                {/* Team name and score */}
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-text-primary truncate">
                    {team.name}
                  </div>
                  <div className="text-2xl font-bold text-secondary">
                    {team.score} <span className="text-sm text-text-secondary font-normal">pts</span>
                  </div>
                </div>

                {/* Score controls */}
                <div className="flex flex-col gap-1">
                  {currentPoints ? (
                    <>
                      <Button
                        size="sm"
                        onClick={() => onScoreChange(team.id, actualPoints)}
                        className="text-xs"
                      >
                        +{actualPoints}
                      </Button>
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => onScoreChange(team.id, -actualPoints)}
                        className="text-xs"
                      >
                        -{actualPoints}
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => onScoreChange(team.id, 100)}
                        className="text-xs"
                      >
                        +100
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => onScoreChange(team.id, -100)}
                        className="text-xs"
                      >
                        -100
                      </Button>
                    </>
                  )}
                </div>

                {/* Edit/Delete */}
                <div className="flex flex-col gap-1">
                  <button
                    onClick={() => handleOpenModal(team)}
                    className="p-1 text-text-secondary hover:text-secondary transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => onDeleteTeam(team.id)}
                    className="p-1 text-text-secondary hover:text-error transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Team Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingTeam ? 'Editar Equipo' : 'Nuevo Equipo'}
        size="sm"
      >
        <div className="space-y-4">
          <Input
            label="Nombre del equipo"
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            placeholder="Ej: Los Genios"
            autoFocus
          />

          <div>
            <label className="text-sm font-medium text-text-secondary mb-2 block">
              Color
            </label>
            <div className="flex gap-2 flex-wrap">
              {availableColors.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  onClick={() => setTeamColor(color.value)}
                  className={cn(
                    'w-10 h-10 rounded-full transition-all',
                    teamColor === color.value
                      ? 'ring-2 ring-offset-2 ring-offset-bg-card ring-secondary scale-110'
                      : 'hover:scale-105'
                  )}
                  style={{ backgroundColor: TEAM_COLORS[color.value] }}
                  title={color.label}
                />
              ))}
            </div>
          </div>

          <div className="flex gap-3 justify-end pt-4">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSave} disabled={!teamName.trim()}>
              {editingTeam ? 'Guardar' : 'Crear'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
