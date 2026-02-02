import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Team, TeamStore, TeamColor } from '@/types';
import { generateId } from '@/lib/utils';

export const useTeamStore = create<TeamStore>()(
  persist(
    (set, get) => ({
      teams: [],

      addTeam: (name: string, color: TeamColor) => {
        const newTeam: Team = {
          id: generateId(),
          name,
          color,
          score: 0,
        };

        set({ teams: [...get().teams, newTeam] });
      },

      updateTeam: (id: string, data: Partial<Omit<Team, 'id'>>) => {
        set({
          teams: get().teams.map((t) =>
            t.id === id ? { ...t, ...data } : t
          ),
        });
      },

      deleteTeam: (id: string) => {
        set({
          teams: get().teams.filter((t) => t.id !== id),
        });
      },

      addScore: (id: string, points: number) => {
        set({
          teams: get().teams.map((t) =>
            t.id === id ? { ...t, score: t.score + points } : t
          ),
        });
      },

      resetScores: () => {
        set({
          teams: get().teams.map((t) => ({ ...t, score: 0 })),
        });
      },
    }),
    {
      name: 'trivia-teams',
    }
  )
);
