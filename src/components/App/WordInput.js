import { PreviousGuesses } from './PreviousGuesses.js';

export const Wordinput = ({
  value,
  setValue,
  previousGuessList,
  setPreviousGuessList,
  guessCount,
  setGuessCount,
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const word_out = value.toUpperCase();
    const updatedList = [
      ...previousGuessList,
      {
        id: crypto.randomUUID(),
        guess: word_out,
      },
    ];
    setPreviousGuessList(updatedList);
    console.log('PreviousGuesses: ', updatedList);
    setValue('');
    setGuessCount(guessCount + 1);
  };

  const handleCharacterCount = (e) => {
    setValue(e.target.value.slice(0, 5));
  };

  return (
    <>
      <form className="guess-input-wrapper" onSubmit={handleSubmit}>
        <label htmlFor="guess-input">Enter guess:</label>
        <input
          id="guess-input"
          type="text"
          value={value}
          maxLength={5}
          onChange={handleCharacterCount}
        />
      </form>
      <PreviousGuesses previousGuessList={previousGuessList} />
    </>
  );
};
