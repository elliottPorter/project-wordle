import React from 'react';
import { sample } from '../../utils';
import { Wordinput } from '../App/WordInput';
import { WORDS } from '../../data';
import { PreviousGuesses } from '../App/PreviousGuesses';

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guesses, setGuesses] = React.useState([]);
  const [value, setValue] = React.useState('');
  const [previousGuessList, setPreviousGuessList] = React.useState([]);
  const [guessCount, setGuessCount] = React.useState(0);

  const handleSubmitGuess = (guess) => {
    const nextGuess = {
      value: guess,
      id: `${guess}-${Math.random()}`
    }
    setGuesses([...guesses, nextGuess]);
  };

  return (
    <>
      <div className="guess-results">
        <PreviousGuesses
          guesses={guesses}
          previousGuessList={previousGuessList}
          setPreviousGuessList={setPreviousGuessList}
        />
      </div>
      {console.log({ previousGuessList })}
      <Wordinput
        value={value}
        setValue={setValue}
        previousGuessList={previousGuessList}
        setPreviousGuessList={setPreviousGuessList}
        guessCount={guessCount}
        setGuessCount={setGuessCount}
        handleSubmitGuess={handleSubmitGuess}
      />
    </>
  );
}

export default Game;
