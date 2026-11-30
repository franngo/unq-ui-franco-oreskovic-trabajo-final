interface TimerAndScoreProps {
    timeLeft: number,
    score: number,
    amountOfWords: number
}

const TimerAndScore = ({ timeLeft, score, amountOfWords } : TimerAndScoreProps) => {

    return (
        <section aria-label="Tiempo y puntaje">
        <p>Tiempo: {timeLeft}s</p>
        <p>Puntaje: {score}</p>
        <p>Cantidad de palabras: {amountOfWords}</p>
        </section>
    )
}

export default TimerAndScore