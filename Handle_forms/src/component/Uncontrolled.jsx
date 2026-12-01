import { useRef } from "react";

function Uncontrolled() {
  const inputRef = useRef();

  function handleClick() {
    alert("Input value: " + inputRef.current.value);
  }
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <input
        type="text"
        ref={inputRef}
        placeholder="Enter your name"
        className="border-2 border-gray-300 rounded-md   "
      />
      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded  "
        onClick={handleClick}
      >
        Show Input Value
      </button>
    </div>
  );
}

export default Uncontrolled;
