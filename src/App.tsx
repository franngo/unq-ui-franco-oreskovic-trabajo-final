import { useState } from 'react'
import { LocalLeaderboard, PlayerWords, TimerAndScore, WordInput } from './components/index.ts'
import type { GameState } from './types/types.ts';
import { validateWord } from './services/validation.service.ts'
import type { ValidateWordResponse } from './services/validation.service.ts';

const App = () => {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [words, setWords] = useState<string[]>([]);
  const [score, setScore] = useState<number>(0);
  const [resetNotification, setResetNotification] = useState<number>(0); //Lo uso para avisar a TimerAndScore que tiene que resetear el timer a 0.
  const [error, setError] = useState<string>('');

  //Si gameState === 'playing', eso significa que el timer está corriendo.

  //Con esta vamos a manejar tanto el caso del inicio de la primera partida como también el caso del reinicio de partida si ya terminamos una antes.
  const handleStartGame = () => {
    setGameState('playing');
    setWords([]);
    setScore(0);
    setResetNotification((prev) => prev + 1)
    setError('');
    //hacer algo más...
  }

  //La palabra recibida es la palabra enviada por el usuario que pasó la validación de zod
  const handleSubmitWord = async (palabra: string) => {
    setGameState('validating'); //se para el timer
    try {
      //Hacemos uso de la función del service, la cual se comunica con la API
      const response = await validateWord(palabra);
      
      //revisar si fue acierto o fallo (se revisa response)
      //si fue acierto, se reinicia el timer a 15, se agrega la palabra a la lista y se aumenta el score.
      //setResetNotification((prev) => prev + 1)
      //aumento score
      //añado palabra a lista
      //si fue fallo, simplemente sigue corriendo el tiempo.
    } catch(error) {
      setError("Error de conexión con el servidor.");
    } finally {
      setGameState('playing'); //se reactiva el timer
    }
  }

  const handleFinishGame = () => {
    setGameState('finished');
    //fijarse si hay que actualizar el leaderboard con el score obtenido
  }

  if (error) return <p>Error: {error}</p>;

  return (
    <main className="app-layout">
      <TimerAndScore isRunning={gameState==='playing'} score={score} timeIsOverFunction={handleFinishGame} resetNotification={resetNotification}/>
      <PlayerWords />
      <WordInput onSubmitWord={handleSubmitWord} canSubmit={gameState==='playing'}/>
      <LocalLeaderboard />
    </main>
  )
}

export default App
