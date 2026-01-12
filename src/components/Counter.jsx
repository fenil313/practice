import React, { useState } from "react";
import "../Counter.css";

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="counter-container">
      <h2>Increment / Decrement</h2>

      <div className="counter-box">
        <button onClick={decrement} className="btn decrement">−</button>
        <span className="count">{count}</span>
        <button onClick={increment} className="btn increment">+</button>
      </div>

      <button onClick={reset} className="btn reset">Reset</button>
    </div>
  );
};

export default Counter;
