import { useEffect, useState, useRef } from 'react';

const INITIAL_SECONDS = 15;

export function useTimer(
    isRunning: boolean,
    timeIsOverFunction: () => void //la función que se llama cuando el timer llega a 0 (handleFinishGame de App)
    ) {
    const [timeLeft, setTimeLeft] = useState<number>(INITIAL_SECONDS); //este timer solo va a estar corriendo si isRunning === true
    const hasNotifiedRef = useRef<boolean>(false); //me dice si ya notifiqué la finalización de la partida actual.

    const resetTimer = () => {
        hasNotifiedRef.current = false;
        setTimeLeft(INITIAL_SECONDS);
    };

    //Cuando isRunning cambia a true, creás un nuevo intervalo para descontar segundos. Cuando cambia a false, desechás el anterior.
    useEffect(() => {
    if (!isRunning) return;

    const id = setInterval(() => {
        setTimeLeft((prev) => prev > 1 ? prev - 1 : 0);}
    , 1000);

    //Esta es una función de limpieza que se va a ejecutar cuando vuelva a cambiar isRunning (de true a false) y se vuelva a ejecutar el useEffect.
    return () => clearInterval(id);
    }, [isRunning]);

    //Uso hasNotifiedRef porque el StrictMode me estaba ejecutando dos veces el efecto. Con esto, lo evito.
    useEffect(() => {
    if (isRunning && timeLeft === 0 && !hasNotifiedRef.current) {
        hasNotifiedRef.current = true;
        timeIsOverFunction();
    }
    }, [isRunning, timeLeft, timeIsOverFunction]);

    return { timeLeft, resetTimer };
}