
import { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("");

  // Add number or operator to display
  const handleClick = (value) => {
    setDisplay(display + value);
  };
  
  // Calculate result
  const handleEqual = () => {
    try {
      setDisplay(eval(display).toString());
    } catch {
      setDisplay("Error");
    }
  };

  // Clear display
  const handleClear = () => {
    setDisplay("");
  };

  return (
    <div className="calc  ">
      <h1>Calculator</h1>
      <input
        type="text"
        value={display}
        readOnly
      />

      <div>
        <button onClick={() => handleClick("7")}>7</button>
        <button onClick={() => handleClick("8")}>8</button>
        <button onClick={() => handleClick("9")}>9</button>
        <button onClick={() => handleClick("/")}>/</button>
      </div>

      <div>
        <button onClick={() => handleClick("4")}>4</button>
        <button onClick={() => handleClick("5")}>5</button>
        <button onClick={() => handleClick("6")}>6</button>
        <button onClick={() => handleClick("*")}>*</button>
      </div>

      <div>
        <button onClick={() => handleClick("1")}>1</button>
        <button onClick={() => handleClick("2")}>2</button>
        <button onClick={() => handleClick("3")}>3</button>
        <button onClick={() => handleClick("-")}>-</button>
      </div>

      <div>
        <button onClick={() => handleClick("0")}>0</button>
        <button onClick={() => handleClick(".")}>.</button>
        <button onClick={handleEqual}>=</button>
        <button onClick={() => handleClick("+")}>+</button>
      </div>

      <div>
        <button onClick={handleClear}>C</button>
      </div>
    </div>
  );
}

export default App;
