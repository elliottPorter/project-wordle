
export const Wordinput = ({
  value,
  setValue,
  previousGuessList,
  setPreviousGuessList,
  guessCount,
  setGuessCount,
  handleSubmitGuess
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // const word_out = value.toUpperCase();
    // const updatedList = [
    //   ...previousGuessList,
    //   {
    //     id: crypto.randomUUID(),
    //     guess: word_out,
    //   },
    // ];
    // handleSubmitGuess(word_out);
    // setPreviousGuessList(updatedList);
    // console.log('PreviousGuesses: ', updatedList);
    setValue('');
    setGuessCount(guessCount + 1);
  };

  const handleCharacterCount = (e) => {
    const filtered = e.target.value
      .slice(0, 5)
      .replace(/[^a-zA-Z\s]/g, '') // strip anything that isn't a letter or space
      .toUpperCase();
    setValue(filtered);
  };

  return (
    <>
      <form className="guess-input-wrapper" onSubmit={handleSubmit}>
        <label htmlFor="guess-input">Enter guess:</label>
        <input
          required
          id="guess-input"
          type="text"
          value={value}
          maxLength={5}
          onChange={handleCharacterCount}
        />
      </form>
    </>
  );
};
