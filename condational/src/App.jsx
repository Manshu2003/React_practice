import "./App.css";
import { useState } from "react";

function App() {
  // const isLoggedIn = false;
  // if (isLoggedIn) {
  //   return <div className="App">welcome back!! you are logged in.</div>;
  // }
  // return <div className="App">please login to continue.</div>;

  //using ternay operator ******

  // const isLoggedIn = true;
  // return (
  //   <div className="App">
  //     {isLoggedIn
  //       ? "welcome back!! you are logged in."
  //       : "please login to continue."}
  //   </div>
  // );

  //conditional rendering with state
  const [show, setShow] = useState(false);
  return (
    <div>
      <button onClick={() => setShow(!show)} className="App">
        {show ? "Hide the content " : "Show the content "}
        Messsage
      </button>
      {show && <h1>this is the content</h1>}
    </div>
  );
}
export default App;
