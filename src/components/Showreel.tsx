import { FilmPlayer } from './FilmPlayer';
import { showreelScenes } from './scenes';

export function Showreel() {
  return (
    <div className="film">
      <div className="film-head">
        <h2>Four systems, running.</h2>
        <p>
          A thirty-six second loop through the work: agent payments, escrowed purchases, a cost
          pipeline for Soroban, and the stack that holds them together. It runs on load, muted;
          turn sound on for the tick.
        </p>
      </div>
      <FilmPlayer label="Showreel" duration={36} scenes={showreelScenes} />
    </div>
  );
}
