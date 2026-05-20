import { GuessRow } from './GuessRow';

export const Guess = ({ theWord, guessCount }) => {
  const theWords = Array.from(theWord);
  const latestWord = theWords[guessCount - 1];

  return (
    <p className="guess">
      {latestWord && <GuessRow word={latestWord} />}
    </p>
  );
};
