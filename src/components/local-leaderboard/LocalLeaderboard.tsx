import type { LeaderboardEntry } from '../../services/leaderboard.service.ts';

interface LocalLeaderboardProps {
  entries: LeaderboardEntry[];
  lastScore?: number;
}

const LocalLeaderboard = ({entries, lastScore} : LocalLeaderboardProps) => {
  return (
    <section className="leaderboard" aria-label="Mejores puntajes locales">
      <h2>Top 10</h2>

      {entries.length === 0 ? (
        <p className="leaderboard-empty">Todavía no hay puntajes guardados.</p>
      ) : (
        <ol className="leaderboard-list">
          {entries.map((entry, index) => (
            <li
              key={entry.id}
              className={
                lastScore !== undefined && entry.score === lastScore //cuando agregue estilos, el último puntaje debería verse resaltado!!
                  ? 'leaderboard-item is-highlight'
                  : 'leaderboard-item'
              }
            >
              <span className="leaderboard-pos">#{index + 1}</span>
              <span className="leaderboard-score"> {entry.score} pts</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

export default LocalLeaderboard