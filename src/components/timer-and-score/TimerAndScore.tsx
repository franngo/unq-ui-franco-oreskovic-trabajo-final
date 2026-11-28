import { useState } from 'react'

interface TimerAndScoreProps {
	isRunning: boolean,
    score: number,
    timeIsOverFunction: () => void
}

const TimerAndScore = ({ isRunning, score, timeIsOverFunction } : TimerAndScoreProps) => {
    const [timer, setTimer] = useState<number>(15); //este timer solo va a estar corriendo si isRunning === true

    //se llama cuando el timer llega a 0
    const handleTimeIsOver = () => {
        //se avisa a App, que va a ejecutar handleFinishGame()
        timeIsOverFunction();
    }

  return (
    <p>Soy el TimerAndScore</p>
  )
}

export default TimerAndScore