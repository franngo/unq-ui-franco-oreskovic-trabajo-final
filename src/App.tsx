import { useState, useCallback, useEffect, useRef } from 'react'
import { LocalLeaderboard, PlayerWords, TimerAndScore, WordInput } from './components/index.ts'
import type { GameState } from './types/types.ts';
import { validateWord } from './services/validation.service.ts'
import type { ValidateWordResponse } from './services/validation.service.ts';
import { useTimer } from './hooks/useTimer.ts';
import { saveScoreToLeaderboard, getLeaderboard } from './services/leaderboard.service.ts'
import type { LeaderboardEntry } from './services/leaderboard.service.ts';
import './App.css';
import { Button } from './components/index.ts'

const App = () => {
  const [gameState, setGameState] = useState<GameState>('idle'); //Si gameState === 'playing', eso significa que el timer está corriendo.
  const [words, setWords] = useState<string[]>([]);
  const [score, setScore] = useState<number>(0);
  const [error, setError] = useState<string>('');
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() =>
    getLeaderboard()
  );
  const latestScoreRef = useRef<number>(0);
  const [gameStartCount, setGameStartCount] = useState<number>(0);
  const [lastSavedEntryId, setLastSavedEntryId] = useState<string | null>(null);

  useEffect(() => {
    latestScoreRef.current = score;
  }, [score]);

  const handleFinishGame = useCallback(() => {
    setGameState('finished');
    setError('');

    //Actualización del leaderboard con el score obtenido
    const finalScore = latestScoreRef.current;

    if (finalScore > 0) {
      const updated = saveScoreToLeaderboard(finalScore);
      setLeaderboard(updated);

      const lastScoreEntry =
      updated.find((entry) => entry.score === finalScore) ?? null;
      setLastSavedEntryId(lastScoreEntry ? lastScoreEntry.id : null);
    } else {
      setLastSavedEntryId(null);
    }

    // Buscamos la entrada que coincide con finalScore para destacar esa fila específica
    // (si tu servicio devuelve el id nuevo o si es la última agregada con ese score)


  }, []);

  const { timeLeft, resetTimer } = useTimer(
    gameState === 'playing',
    handleFinishGame
  );

  //Con esta vamos a manejar tanto el caso del inicio de la primera partida como también el caso del reinicio de partida si ya terminamos una antes.
  const handleStartGame = () => {
    resetTimer();
    setWords([]);
    setScore(0);
    setError(''); //podría no hacerse, ya que lo hacemos con cada finalización de partida.
    setLastSavedEntryId(null);
    setGameState('playing');
    setGameStartCount((prev) => prev + 1);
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
      resetTimer();
      setScore((prev) => prev + normalizedWord.length);
      setWords((prev) => [...prev, normalizedWord]);
    } catch(error) {
      setError("Error de conexión con el servidor.");
    } finally {
      setGameState('playing'); //se reactiva el timer
    }
  }

  return (
    <main className="app-layout">
      <h1>Palabras Encadenadas</h1>

      <TimerAndScore timeLeft={timeLeft} score={score} amountOfWords={words.length}/>

      <PlayerWords words={words}/>

      <WordInput onSubmitWord={handleSubmitWord} canSubmit={gameState==='playing'} focusSignal={gameStartCount}/>

      {error && <p className="game-error" role="alert">Error: {error}</p>}

      {gameState === 'idle' && (
        /*
        <button type="button" onClick={handleStartGame}>
          Empezar a jugar
        </button>
        */
        <Button variant="primary" size="small" type="button" onClick={handleStartGame}>
            Empezar a jugar
        </Button>
      )}

      {(gameState === 'playing' || gameState === 'validating') && (
        /*
        <button
          type="button"
          onClick={handleStartGame}
          disabled={gameState === 'validating'}
        >
          Reiniciar
        </button>
        */
        <Button variant="primary" size="small" type="button" onClick={handleStartGame} disabled={gameState === 'validating'}>
            Reiniciar
        </Button>
      )}

      {gameState === 'finished' && (
        /*
        <button type="button" onClick={handleStartGame}>
          Jugar de nuevo
        </button>
        */
        <Button variant="primary" size="small" type="button" onClick={handleStartGame}>
            Jugar de nuevo
        </Button>
      )}

      <LocalLeaderboard entries={leaderboard} lastSavedEntryId={gameState === 'finished' ? lastSavedEntryId : undefined} />
    </main>
  )
}

export default App
