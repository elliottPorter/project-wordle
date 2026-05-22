// import { NUM_OF_GUESSES_ALLOWED } from '../../constants';
// import { range } from '../../utils';

export const PreviousGuesses = ({ previousGuessList, guesses }) => {
  return (
    <>
      {guesses.map((guess, index) => (
        <p key={index}>{guess}</p>
      ))}
    </>
  );
};
