import Game from '../Game';
import Header from '../Header';
import { Wordinput } from './WordInput';

function App() {
  return (
    <div className="wrapper">
      <Header />

      <div className="game-wrapper">
        <Game />
        <Wordinput />
      </div>
    </div>
  );
}

export default App;
