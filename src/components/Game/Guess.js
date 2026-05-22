import { range } from '../../utils';

export const Guess = ({ previousGuessList }) => {
  return (
    <p className="guess">
      {range(5).map((num) => (
        <span className="cell" key={num}>
          {previousGuessList ? previousGuessList[num] : undefined}
        </span>
      ))}
    </p>
  );
};
