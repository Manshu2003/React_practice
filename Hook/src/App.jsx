import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [decment, setDecrement] = useState(0);
  useEffect(() => {
    console.log("useEffect called");
  }, [count]);

  return (
    <>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <h1>{decment}</h1>
      <button onClick={() => setDecrement(decment - 1)}>decrement</button>
    </>
  );
}

export default App;
