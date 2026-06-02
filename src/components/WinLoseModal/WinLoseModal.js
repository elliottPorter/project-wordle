import React from 'react';

function WinLoseModal({ result, count }) {
  let banner;

  if (result === 'win') {
    banner = <div class="happy banner">
          <p>
            <strong>Congratulations!</strong> You guessed the word in
            <strong> {count} guess{count > 1 ? 'es' : ''}</strong>.
          </p>
        </div>;
  } else if (result === 'lose') {
    banner = <div class="sad banner">
        <p>
          Sorry, the correct answer is <strong>LEARN</strong>.
        </p>
      </div>;
  }

  return <>{banner}</>;
}

export default WinLoseModal;
