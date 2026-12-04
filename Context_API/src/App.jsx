import A from "./components/A";
import B from "./components/B";

import "./App.css";

function App() {
  return (
    <>
      <div className="bg-blue-500 p-4 w-50 h-full">
        App
        <A />
        <B />
      </div>
    </>
  );
}

export default App;
