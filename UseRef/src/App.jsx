import "./App.css";
import { useRef, useState, useEffect } from "react";

function App() {
  // const divRed = useRef();

  // const handleClick = () => {
  //   divRed.current.style.backgroundColor = "blue";
  //   divRed.current.style.borderRadius = "100px";
  // };

  const [count, setCount] = useState(0);
  const recount = useRef(0);
  const handleIncrement = () => {
    setCount(count + 1);
  };

  useEffect(() => {
    console.log("Component mounted or updated");
    recount.current += 1;
  });
  return (
    <>
      {/* <div ref={divRed} className="hero"></div>
      <button onClick={handleClick}>Click me</button> */}
      <div className="hero">
        <h1 className="hero h1">{count}</h1>
      </div>
      <p>Recount: {recount.current}</p>
      <button onClick={handleIncrement}>Increment</button>
    </>
  );
}

export default App;
