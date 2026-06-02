import React from 'react';

import { sample } from '../../utils';
import { WORDS } from '../../data';
import GuessInput from '../GuessInput';
import GuessList from '../GuessList/GuessList';
import WinLoseModal from '../WinLoseModal';

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info(answer);

function Game() {
  const [guessList, setGuessList] = React.useState([]);

  const guessCount = guessList.length;
  const result = guessList.includes(answer) ? 'win' : guessCount >= 6 ? 'lose' : '';

  return (
    <>
      <GuessList
        guessList={guessList}
        answer={answer}
      />
      <GuessInput guessList={guessList} setGuessList={setGuessList} />
      <WinLoseModal count={guessCount} answer={answer} result={result} />
    </>
  );
}

export default Game;
