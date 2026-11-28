import { useState } from 'react'
import { LocalLeaderboard, PlayerWords, TimerAndScore, WordInput } from './components/index.ts'
import type { GameState } from './types/types.ts';

const App = () => {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [words, setWords] = useState<string[]>([]);
  const [score, setScore] = useState<number>(0);
  const [error, setError] = useState<string>("");

  //Si gameState === 'playing', eso significa que el timer está corriendo.

  return (
    <main className="app-layout">
      <TimerAndScore />
      <PlayerWords />
      <WordInput />
      <LocalLeaderboard />
    </main>
  )
}

export default App
