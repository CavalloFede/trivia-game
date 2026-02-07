// Question content types
export type QuestionType = 'text' | 'image' | 'audio';

// Category
export interface Category {
  id: string;
  name: string;
  order: number;
}

// Question
export interface Question {
  id: string;
  categoryId: string;
  text: string;
  answer: string;
  points: number;
  isRed: boolean; // Double points - hidden from players
  type: QuestionType;
  imageUrls?: string[]; // Max 4 images
  youtubeUrl?: string;
  audioDuration?: 15 | 30 | 45; // Duration in seconds for audio questions
  isUsed: boolean;
}

// Team
export interface Team {
  id: string;
  name: string;
  color: TeamColor;
  score: number;
}

export type TeamColor = 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'orange';

export const TEAM_COLORS: Record<TeamColor, string> = {
  blue: '#3B82F6',
  green: '#22C55E',
  yellow: '#EAB308',
  red: '#EF4444',
  purple: '#A855F7',
  orange: '#F97316',
};

// Game State
export interface GameState {
  gameStarted: boolean;
  currentQuestion: Question | null;
  isQuestionRevealed: boolean;
  isAnswerRevealed: boolean;
  isAudioPlaying: boolean;
}

// Store Types
export interface CategoryStore {
  categories: Category[];
  addCategory: (name: string) => void;
  updateCategory: (id: string, name: string) => void;
  deleteCategory: (id: string) => void;
  reorderCategories: (categories: Category[]) => void;
}

export interface QuestionStore {
  questions: Question[];
  addQuestion: (question: Omit<Question, 'id' | 'isUsed'>) => void;
  updateQuestion: (id: string, question: Partial<Question>) => void;
  deleteQuestion: (id: string) => void;
  markAsUsed: (id: string) => void;
  resetAllQuestions: () => void;
  getQuestionsByCategory: (categoryId: string) => Question[];
}

export interface TeamStore {
  teams: Team[];
  addTeam: (name: string, color: TeamColor) => void;
  updateTeam: (id: string, data: Partial<Omit<Team, 'id'>>) => void;
  deleteTeam: (id: string) => void;
  addScore: (id: string, points: number) => void;
  resetScores: () => void;
}

export interface GameStore extends GameState {
  startGame: () => void;
  endGame: () => void;
  selectQuestion: (question: Question) => void;
  revealQuestion: () => void;
  revealAnswer: () => void;
  closeQuestion: () => void;
  resetGame: () => void;
  playAudio: () => void;
  pauseAudio: () => void;
  toggleAudio: () => void;
}

// Component Props
export interface QuestionCellProps {
  question: Question;
  isGameMaster: boolean;
  onClick?: () => void;
}

export interface QuestionModalProps {
  question?: Question;
  categoryId: string;
  isOpen: boolean;
  onClose: () => void;
  onSave: (question: Omit<Question, 'id' | 'isUsed'>) => void;
}

export interface QuestionRevealProps {
  question: Question;
  category: Category;
  showAnswer: boolean;
  onClose: () => void;
}

export interface AudioQuestionProps {
  youtubeUrl: string;
  autoplay?: boolean;
}

export interface TeamScoresProps {
  teams: Team[];
  onScoreChange: (teamId: string, delta: number) => void;
  editable?: boolean;
}

export interface GameBoardProps {
  categories: Category[];
  questions: Question[];
  isGameMaster: boolean;
  onQuestionSelect?: (question: Question) => void;
}

// Default point values for questions
export const DEFAULT_POINT_VALUES = [100, 200, 300, 400, 500];
