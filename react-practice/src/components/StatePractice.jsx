import { useState } from "react";

export default function StatePractice(){
    //Counter
    const [count, setCount] = useState(0);

    //Toggle
    const[isOn, setIsOn] = useState(false);

    //Text Input
    const [text, setText] = useState("");

     return (
    <section style={{ padding: 12, borderTop: "1px solid #ddd" }}>
      <h2>useState Practice</h2>

      {/* Counter */}
      <div style={{ marginBottom: 16 }}>
        <h3>Counter</h3>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count - 1)}>-</button>{" "}
        <button onClick={() => setCount(count + 1)}>+</button>
      </div>

      {/* Toggle */}
      <div style={{ marginBottom: 16 }}>
        <h3>Toggle</h3>
        <p>Status: {isOn ? "ON" : "OFF"}</p>
        <button onClick={() => setIsOn(!isOn)}>Toggle</button>
      </div>

      {/* Text Input */}
      <div>
        <h3>Text Input</h3>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type here..."
        />
        <p>You typed: {text}</p>
      </div>
    </section>
  );

}