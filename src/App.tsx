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
    setError(''); //podría no hacerse, ya que lo hacemos con cada finalización de partida.
  }

  //La palabra recibida es la palabra enviada por el usuario que pasó la validación de zod
  const handleSubmitWord = async (palabra: string) => {
    setGameState('validating'); //se para el timer
    try {
      //Hacemos uso de la función del service, la cual se comunica con la API
      const response = await validateWord(palabra);
      
      //Revisamos si fue acierto o fallo.

      if (!response.exists) {
        setError('La palabra no existe.');
        return;
      }

      //Normalizamos la palabra para tenerla sin espacios al principio o final y en minúsculas, que es como van a estar todas las palabras en words.
      const normalizedWord = palabra.trim().toLowerCase();

      if (words.includes(normalizedWord)) {
        setError('La palabra ya fue utilizada.');
        return;
      }

      if (words.length > 0) {
        const lastWord = words[words.length - 1];
        const expectedFirstLetter = lastWord.slice(-1);

        if (!normalizedWord.startsWith(expectedFirstLetter)) {
          setError(`La palabra debe empezar con "${expectedFirstLetter.toUpperCase()}".`);
          return;
        }
      }

      //Si fue fallo, simplemente sigue corriendo el tiempo.

      //Caso acierto:
      setError(''); //Limpiamos un posible error del intento anterior.
      setResetNotification((prev) => prev + 1)
      setScore((prev) => prev + normalizedWord.length);
      setWords((prev) => [...prev, normalizedWord]);
    } catch(error) {
      setError("Error de conexión con el servidor.");
    } finally {
      setGameState('playing'); //se reactiva el timer
    }
  }

  const handleFinishGame = () => {
    setGameState('finished');
    setError('');
    //fijarse si hay que actualizar el leaderboard con el score obtenido
  }

  return (
    <main className="app-layout">
      <TimerAndScore isRunning={gameState==='playing'} score={score} timeIsOverFunction={handleFinishGame} resetNotification={resetNotification}/>

      <PlayerWords words={words}/>

      <WordInput onSubmitWord={handleSubmitWord} canSubmit={gameState==='playing'}/>

      {error && <p className="game-error" role="alert">Error: {error}</p>}

      {gameState === 'idle' && (
        <button type="button" onClick={handleStartGame}>
          Empezar a jugar
        </button>
      )}

      {(gameState === 'playing' || gameState === 'validating') && (
        <button
          type="button"
          onClick={handleStartGame}
          disabled={gameState === 'validating'}
        >
          Reiniciar
        </button>
      )}

      {gameState === 'finished' && (
        <button type="button" onClick={handleStartGame}>
          Jugar de nuevo
        </button>
      )}

      <LocalLeaderboard />
    </main>
  )
}

export default App
