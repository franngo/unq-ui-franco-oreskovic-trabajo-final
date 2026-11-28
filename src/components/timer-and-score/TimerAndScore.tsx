import { useState } from 'react'

const TimerAndScore = () => {
    const [timer, setTimer] = useState<number>(15);

    //se llama cuando el timer llega a 0
    const handleTimeIsOver = () => {
        //se avisa a App, que va a ejecutar handleFinishGame()
    }

  return (
    <p>Soy el TimerAndScore</p>
  )
}

export default TimerAndScore