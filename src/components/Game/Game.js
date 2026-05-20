import React from 'react';
import { Guess } from './Guess';
import { sample } from '../../utils';
import { range } from '../../utils';
import { Wordinput } from '../App/WordInput';
import { WORDS } from '../../data';
import { NUM_OF_GUESSES_ALLOWED } from '../../constants';

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [value, setValue] = React.useState('');
  const [previousGuessList, setPreviousGuessList] = React.useState([]);
  const [guessCount, setGuessCount] = React.useState(0);
  return (
    <>
      <div className="guess-results">
        {range(NUM_OF_GUESSES_ALLOWED).map((guess) => (
          <Guess
            theWord={previousGuessList}
            key={guess}
            guessCount={guessCount}
          />
        ))}
      </div>
      <Wordinput
        value={value}
        setValue={setValue}
        previousGuessList={previousGuessList}
        setPreviousGuessList={setPreviousGuessList}
        guessCount={guessCount}
        setGuessCount={setGuessCount}
      />
    </>
  );
}

export default Game;
