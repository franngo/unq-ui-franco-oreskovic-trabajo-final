import { useState, useEffect } from 'react'

interface TimerAndScoreProps {
	isRunning: boolean,
    score: number,
    timeIsOverFunction: () => void,
    resetNotification: number
}

const segundos_inciales = 15;

const TimerAndScore = ({ isRunning, score, timeIsOverFunction, resetNotification } : TimerAndScoreProps) => {
    const [timer, setTimer] = useState<number>(segundos_inciales); //este timer solo va a estar corriendo si isRunning === true

    //se llama cuando el timer llega a 0
    const handleTimeIsOver = () => {
        //se avisa a App, que va a ejecutar handleFinishGame()
        timeIsOverFunction();
    }

    useEffect(() => {
        if (!isRunning) return;

        const intervalId = setInterval(() => {
            setTimer((prev) => prev > 0 ? prev - 1 : 0);
        }, 1000);

        //Esta es una función de limpieza que se va a ejecutar cuando vuelva a cambiar isRunning (de true a false) y se vuelva a ejecutar el useEffect.
        return () => {
            clearInterval(intervalId);
        };
    }, [isRunning]);

    useEffect(() => {
        setTimer(segundos_inciales);
    }, [resetNotification]);

    useEffect(() => {
        if(isRunning && timer===0) {
            handleTimeIsOver();
        }
    }, [isRunning, timer]);

    return (
        <section aria-label="Tiempo y puntaje">
        <p>Tiempo: {timer}s</p>
        <p>Puntaje: {score}</p>
        </section>
    )
}

export default TimerAndScore