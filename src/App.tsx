import { useState } from 'react'
import { LocalLeaderboard, PlayerWords, TimerAndScore, WordInput } from './components/index.ts'

const App = () => {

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
