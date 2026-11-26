import "./App.css";
// import Card from "./components/Card";
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const incrementCount = () => {
    // setCount(count + 1);
    setCount((prevCount) => prevCount + 1);
  };

  return (
    <>
      <h1>Welcome to My App</h1>
      <h2>Count: {count}</h2>
      <button className="counter" onClick={incrementCount}>
        Increment
      </button>

      {/* <Card /> */}
    </>
    
  );
}

export default App;
