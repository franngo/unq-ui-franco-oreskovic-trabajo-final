interface TimerAndScoreProps {
    timeLeft: number,
    score: number
}

const TimerAndScore = ({ timeLeft, score } : TimerAndScoreProps) => {

    return (
        <section aria-label="Tiempo y puntaje">
        <p>Tiempo: {timeLeft}s</p>
        <p>Puntaje: {score}</p>
        </section>
    )
}

export default TimerAndScore