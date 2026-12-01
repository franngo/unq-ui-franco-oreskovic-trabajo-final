import type { LeaderboardEntry } from '../../services/leaderboard.service.ts';
import './LocalLeaderboard.css'

interface LocalLeaderboardProps {
  entries: LeaderboardEntry[];
  lastSavedEntryId?: string | null;
}

const LocalLeaderboard = ({entries, lastSavedEntryId} : LocalLeaderboardProps) => {
  return (
    <section className="leaderboard" aria-label="Mejores puntajes locales">
      <h2>Top 10</h2>

      {entries.length === 0 ? (
        <p className="leaderboard-empty">Todavía no hay puntajes guardados.</p>
      ) : (
        <ol className="leaderboard-list">
          {entries.map((entry, index) => {
            const isHighlighted =
              lastSavedEntryId !== undefined &&
              lastSavedEntryId !== null &&
              entry.id === lastSavedEntryId;

            return (
              <li
                key={entry.id}
                className={
                  isHighlighted
                    ? 'leaderboard-item is-highlight'
                    : 'leaderboard-item'
                }
              >
                <span className="leaderboard-pos">#{index + 1}</span>
                <span className="leaderboard-score">{entry.score} pts</span>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}

export default LocalLeaderboard