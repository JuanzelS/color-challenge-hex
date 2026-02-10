import React, { useState, useEffect } from "react";
import "./App.css";

// --- Helper Functions ---
function getRandomNumber() {
  return Math.floor(Math.random() * 256);
}

function toHex(num) {
  return num.toString(16).padStart(2, "0");
}

function getRandomColor() {
  return `#${toHex(getRandomNumber())}${toHex(getRandomNumber())}${toHex(getRandomNumber())}`;
}

export default function App() {
  const [colors, setColors] = useState([]);
  const [targetColor, setTargetColor] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    resetGame();
  }, []);

  function resetGame() {
    const newColors = [getRandomColor(), getRandomColor(), getRandomColor()];
    setColors(newColors);

    const randomIndex = Math.floor(Math.random() * 3);
    setTargetColor(newColors[randomIndex]);

    setMessage("");
  }

  function handleGuess(color) {
    if (color === targetColor) {
      setMessage("Correct!");
    } else {
      setMessage("Incorrect");
    }
  }

  return (
    <div className="app">
      <h1>Color Challenge</h1>

      <div className="row">
        {colors.map((color, index) => (
          <div
            key={index}
            className="square"
            style={{ backgroundColor: color }}
            onClick={() => handleGuess(color)}
          />
        ))}
      </div>

      <p className="target">Click this color: <strong>{targetColor}</strong></p>

      <p className="message">{message}</p>

      <button onClick={resetGame}>Play Again</button>
    </div>
  );
}