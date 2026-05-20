export const GuessRow = ({ word }) => {
  const theArray = Array.from(word);

  const theLetters = theArray.map((letter) => ({
    letter,
    id: crypto.randomUUID(),
  }));

  // console.log('The word within GuessRow.js ', theLetters)
  return (
    <>
      {theLetters.map((letter) => (
        <span key={letter.id} className="cell">
          {letter.letter}
        </span>
      ))}

    </>
  )
};
