# Trivia Master

A Jeopardy-style trivia game with Game Master controls, built for live events and game nights.

## Features

- **6 Categories** with customizable questions (100-500 points each)
- **3 Question Types**: Text only, Text + Images (up to 4), Text + YouTube Audio
- **Red Questions**: Double points, hidden from players until revealed
- **Team Management**: Create teams, track scores, assign points
- **Dual View System**:
  - GM Dashboard for setup and control
  - Clean player view for projector/TV display
- **Audio Controls**: Play/pause YouTube audio with configurable duration (15/30/45 sec)
- **Real-time Sync**: Player view updates automatically when GM makes changes

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Docker

```bash
# Build and run with Docker Compose
docker-compose up --build

# Or build manually
docker build -t trivia-game .
docker run -p 3000:3000 trivia-game
```

## How to Use

### 1. Setup (`/setup`)
- Create up to 6 categories
- Add questions with points, text, and optional media
- Mark questions as "Red" for double points (hidden from players)

### 2. Control Panel (`/control`)
- Open player view in a separate window/screen
- Click questions on the board to select them
- Use the control panel to:
  - Reveal question to players
  - Control audio playback for music questions
  - Reveal answer when ready
  - Assign points to the winning team
  - Mark question as completed

### 3. Player View (`/play`)
- Project this on a TV/screen for players
- Shows the game board and team scores
- Displays questions when GM reveals them
- Fullscreen mode available

## Tech Stack

- **Next.js 16** with App Router and Turbopack
- **Tailwind CSS v4** for styling
- **Zustand** for state management with localStorage persistence
- **TypeScript** for type safety

## Project Structure

```
src/
├── app/
│   ├── page.tsx        # Home page
│   ├── setup/          # GM setup dashboard
│   ├── control/        # GM control panel during game
│   └── play/           # Player view for projector
├── components/
│   ├── board/          # Game board components
│   ├── control/        # Control panel components
│   ├── question/       # Question display components
│   ├── setup/          # Setup form components
│   └── ui/             # Reusable UI components
├── stores/             # Zustand stores
├── types/              # TypeScript definitions
└── lib/                # Utility functions
```

## License

MIT
