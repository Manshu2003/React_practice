import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { increment } from "../features/counterSlice";
import { decrement } from "../features/counterSlice";
import { changeByValue } from "../features/counterSlice";
import { useState } from "react";

function Counter() {
  const [inputValue, setInputValue] = useState();
  const storeValue = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const handleIncrement = () => {
    dispatch(increment());
  };
  const handleDecrement = () => {
    dispatch(decrement());
  };
  const handleChangeByValue = () => {
    dispatch(changeByValue(inputValue));
  };
  return (
    <div className="flex flex-col items-center justify-center gap-2 mt-10 ">
      <h2 className="text-2xl font-bold">{storeValue}</h2>
      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={handleIncrement}>Increment</button>
      <br />
      <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded" onClick={handleDecrement}>Decrement</button>
      <br />
      <label className="font-bold" htmlFor="value">Value:</label>
      <input className="input-field border-2 border-black rounded-md p-1"
        type="number"
        id="value"
        onChange={(e) => setInputValue(Number(e.target.value))}
      />
      <br />
      <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded" onClick={handleChangeByValue}>Change by Value</button>
    </div>
  );
}

export default Counter;
