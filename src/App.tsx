import { useState } from 'react'
import { LocalLeaderboard, PlayerWords, TimerAndScore, WordInput } from './components/index.ts'
import type { GameState } from './types/types.ts';

const App = () => {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [words, setWords] = useState<string[]>([]);
  const [score, setScore] = useState<number>(0);
  const [error, setError] = useState<string>("");

  //Si gameState === 'playing', eso significa que el timer está corriendo.

  //Con esta también vamos a manejar el caso del reinicio de partida si ya terminamos una.
  const handleStartGame = () => {
    setGameState('playing');
    setWords([]);
    setScore(0);
    //hacer algo más...
  }

  const handleSubmitWord = async (palabra) => {
    setGameState('validating'); //se para el timer
    try {
      //hacer uso de la función del service, la cual se comunica con la API
      //response = await validateWord(palabra);
      //obtener el resultado
      //revisar si fue acierto o fallo (se revisa response)
      //si fue acierto, se reinicia el timer a 15, se agrega la palabra a la lista y se aumenta el score.
      //si fue fallo, simplemente sigue corriendo el tiempo.
    } catch(error) {
      //setError
    } finally {
      setGameState('playing'); //se reactiva el timer
    }
  }

  const handleFinishGame = () => {
    setGameState('finished');
    //fijarse si hay que actualizar el leaderboard con el score obtenido
  }

  return (
    <main className="app-layout">
      <TimerAndScore isRunning={gameState==='playing'} score={score} timeIsOverFunction={handleFinishGame}/>
      <PlayerWords />
      <WordInput />
      <LocalLeaderboard />
    </main>
  )
}

export default App
