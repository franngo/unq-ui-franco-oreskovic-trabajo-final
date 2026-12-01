import './PlayerWords.css';

interface PlayerWordsProps {
    words: string[];
}

const MAX_VISIBLE_WORDS = 4;

const PlayerWords = ({ words } : PlayerWordsProps) => {
    const visibleWords = words.slice(-MAX_VISIBLE_WORDS);
    const lastWord = visibleWords[visibleWords.length - 1];
    const nextLetter = lastWord ? lastWord.slice(-1).toUpperCase() : null;

    return (
        <section className="player-words">
            {visibleWords.length === 0 ? (
                <p className="player-words__empty">¡Ingresá tu primera palabra!</p>
            ) : (
                <>
                <ul className="player-words__list">
                    {visibleWords.map((word, index) => {
                    const isLast = index === visibleWords.length - 1;
                    return (
                        <li
                            key={`${word}`}
                            className={isLast ? "player-words__item--latest" : "player-words__item"}
                        >
                        {word}
                        </li>
                    );
                    })}
                </ul>
                {nextLetter && (
                    <p className="player-words__hint">
                        Siguiente con: <strong>{nextLetter}</strong>
                    </p>
                )}
                </>
            )}
        </section>
    );
}

export default PlayerWords