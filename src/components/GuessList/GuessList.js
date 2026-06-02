import React from 'react';
import Guess from '../Guess/Guess';

function GuessList({ guessList }) {
  return (
    <div className="guess-results">
      {guessList.map((guess,index) => (
        <Guess key={index} value={guess} />
      ))}
    </div>
  );
}

export default GuessList;
