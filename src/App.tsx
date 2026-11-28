import { useState } from 'react'
import { LocalLeaderboard, PlayerWords, TimerAndScore, WordInput } from './components/index.ts'

const App = () => {
  const [gameState, setGameState] = useState<string>(null);
  const [words, setWords] = useState<string[]>([]);
  const [score, setScore] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [error, setError] = useState<string>(null);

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
