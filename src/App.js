import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(c => c + 1);
  const decrement = () => setCount(c => Math.max(0, c - 1));
  const reset = () => setCount(0);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Counter App</h1>

        <div className="counter-container">
          <div className="count-display" aria-live="polite">{count}</div>

          <div className="buttons">
            <button className="btn" onClick={decrement} disabled={count === 0}>Decrement</button>
            <button className="btn" onClick={reset}>Reset</button>
            <button className="btn" onClick={increment}>Increment</button>
          </div>

          {count === 0 && <div className="message">Value is zero</div>}
        </div>
      </header>
    </div>
  );
}

export default App;
