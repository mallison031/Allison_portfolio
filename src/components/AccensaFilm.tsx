import { FilmPlayer } from './FilmPlayer';
import { accensaScenes } from './scenes';

export function AccensaFilm() {
  return (
    <div className="film">
      <div className="film-head">
        <h2>A payment, made accountable.</h2>
        <p>
          The case film follows one receipt from an HTTP 402 challenge to a verified on-chain
          anchor, then loops. It runs on load, muted.
        </p>
      </div>
      <FilmPlayer label="Accensa case film" duration={70} scenes={accensaScenes} />
    </div>
  );
}
