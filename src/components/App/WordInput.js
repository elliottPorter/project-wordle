import { useState } from 'react';
import { PreviousGuesses } from './PreviousGuesses.js';

export const Wordinput = () => {
  const [value, setValue] = useState('');
  const [previousGuessList, setPreviousGuessList] = useState([]);
  const handleSubmit = (e) => {
    e.preventDefault();
    const word_out = value.toUpperCase();
    setPreviousGuessList([
      ...previousGuessList,
      {
        id: crypto.randomUUID(),
        guess: value,
      },
    ]);
    console.log(word_out);
    console.log('PreviousGuesses: ',previousGuessList)
    setValue('');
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
