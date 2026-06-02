import React from 'react';

function GuessInput({ guessList, setGuessList }) {
  const [tentativeGuess, setTentativeGuess] = React.useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setTentativeGuess('');
    // setGuessList([...guessList, {
    //   id: crypto.randomUUID(),
    //   value: tentativeGuess,
    // }]);
    setGuessList([...guessList, tentativeGuess]);
  };

  const handleInput = (e) => {
    const input = e.target.value.toUpperCase();
    setTentativeGuess(input);
  };

  return (
    <div>
      <form className="guess-input-wrapper" onSubmit={handleSubmit}>
        <label htmlFor="guess-input">Enter guess:</label>
        <input
          required
          id="guess-input"
          type="text"
          value={tentativeGuess}
          onChange={handleInput}
          minLength={5}
          maxLength={5}
        />
      </form>
    </div>
  );
}

export default GuessInput;
