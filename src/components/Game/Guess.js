import { NUM_OF_GUESSES_ALLOWED } from '../../constants';
import { range } from '../../utils';

export const Guess = () => {
  return (
    <div className="guess-results">
      {range(NUM_OF_GUESSES_ALLOWED).map((guess) => (
        <p className="guess" key={guess}>
          <span className="cell"></span>
          <span className="cell"></span>
          <span className="cell"></span>
          <span className="cell"></span>
          <span className="cell"></span>
        </p>
      ))}
    </div>
  );
};
