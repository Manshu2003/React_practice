import "./App.css";
import { useEffect } from "react";
import useMyStore from "./Store";

function App() {
  const count = useMyStore((state) => state.count);
  const name = useMyStore((state) => state.name);
  const increaseCount = useMyStore((state) => state.increaseCount);
  const capitalizeName = useMyStore((state) => state.capitalizeName);

  useEffect(() => {
    console.log("Count changed:", count);
  });
  return (
    <>
      <div className="bg-gray-100 min-h-screen flex flex-col items-center justify-center">
        <p className="text-2xl font-bold">{count}</p>
        <p className="text-lg">{name}</p>
        <button
          onClick={increaseCount}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4"
        >
          Increment
        </button>
        <button
          onClick={capitalizeName}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4"
        >
          Capitalize Name
        </button>
      </div>
    </>
  );
}

export default App;
{
  /*

  1. create -> use
  2. set karne ke liye --> set(), and get karne ke liye --> get()
  3. subscription is directly dependent to rerender
  4. Pure store ka subscription ek baari me nahi lena hai (performance down ho jaayega)
  5. middlewares use kar skte ho
  6. persist middleware --> to save date into local or session storage
  7. devtools middleware --> visual representation of state and actions
  
*/
}
