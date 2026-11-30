import { useEffect, useState } from 'react';

const INITIAL_SECONDS = 15;

export function useTimer(
  isRunning: boolean,
  timeIsOverFunction: () => void //la función que se llama cuando el timer llega a 0 (handleFinishGame de App)
) {
  const [timeLeft, setTimeLeft] = useState<number>(INITIAL_SECONDS); //este timer solo va a estar corriendo si isRunning === true

  const resetTimer = () => {
    setTimeLeft(INITIAL_SECONDS);
  };

  //Cuando isRunning cambia a true, creás un nuevo intervalo para descontar segundos. Cuando cambia a false, desechás el anterior.
  useEffect(() => {
    if (!isRunning) return;

    const id = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          timeIsOverFunction();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    //Esta es una función de limpieza que se va a ejecutar cuando vuelva a cambiar isRunning (de true a false) y se vuelva a ejecutar el useEffect.
    return () => clearInterval(id);
  }, [isRunning, timeIsOverFunction]);

  return { timeLeft, resetTimer };
}