import { useState } from "react";
import "./bg.css";

export default function Bg() {
  const [color, setColor] = useState("white");

  return (
    <div className="container">
      <h1>Background Color Changer</h1>

      <div
        className="color-box"
        style={{ backgroundColor: color }}
      ></div>

      <div className="buttons">
        <button onClick={() => setColor("red")}>Red</button>
        <button onClick={() => setColor("green")}>Green</button>
        <button onClick={() => setColor("blue")}>Blue</button>
      </div>
    </div>
  );
}