export const PreviousGuesses = ({ previousGuessList }) => {
  return (
    <>
      <h3>Previous guesses</h3>

      <ul>
        {previousGuessList.map((guess) => (
          <li className="guess" key={guess.id}>
            {guess.guess}
          </li>
        ))}
      </ul>
    </>
  );
};
