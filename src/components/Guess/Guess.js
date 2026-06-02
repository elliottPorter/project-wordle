import React from 'react';
import { range } from '../../utils';
import { checkGuess } from '../../game-helpers';

function Guess({ value, answer }) {
  const checked = checkGuess(value, answer);

  return (

    <p className="guess">
      {range(5).map((num) => (
        // console.log(checked[num].status);
        <span key={num} className={`cell ${checked ? checked[num].status : ''}`}>
          {value ? value[num] : undefined}

        </span>
      ))}
    </p>
  );
}

export default Guess;
