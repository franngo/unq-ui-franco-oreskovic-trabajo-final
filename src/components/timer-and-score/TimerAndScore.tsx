import './TimerAndScore.css';

interface TimerAndScoreProps {
    timeLeft: number,
    score: number,
    amountOfWords: number
}

const TimerAndScore = ({ timeLeft, score, amountOfWords } : TimerAndScoreProps) => {
    const isTimeUp = timeLeft === 0;

    return (
        <section className="timer-score" aria-label="Tiempo y puntaje">
            <div className={isTimeUp ? 'stat-card is-expired' : 'stat-card'}>
                <span className="stat-label">Tiempo</span>
                <strong className="stat-value">{timeLeft}s</strong>
            </div>

            <div className="stat-card">
                <span className="stat-label">Puntaje</span>
                <strong className="stat-value">{score}</strong>
            </div>

            <div className="stat-card">
                <span className="stat-label">Palabras</span>
                <strong className="stat-value">{amountOfWords}</strong>
            </div>
        </section>
    )
}

export default TimerAndScore