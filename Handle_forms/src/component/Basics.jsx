import { useState } from "react";

function Basics() {
  const [name, setname] = useState("");
  return (
    <>
      <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-2xl font-bold">Input: </h1>
        <input
          type="text"
          className="border-2 border-gray-300 rounded-md   "
          value={name}
          onChange={(e) => setname(e.target.value)}
          placeholder="Enter your name"
        />
      </div>
    </>
  );
}

export default Basics;
