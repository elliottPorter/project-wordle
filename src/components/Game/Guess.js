export const Guess = ({ theWord, guessCount }) => {
  const theWords = Array.from(theWord);
  console.log('The words array seen within Guess component', theWords);
  return (
    <p className="guess">
      {theWords.map((word) => {
        const theLetters = [...word.guess].map((letter) => ({
          letter,
          id: crypto.randomUUID(),
        }));
        return theLetters.map((letter) => (
          <span key={letter.id} className="cell">
            {letter.letter}
          </span>
        ));
      })}
    </p>
  );
};
