import { useMyContext } from "../MyContext.jsx";
function F() {
  const { setCount } = useMyContext();
  return (
    <div className="bg-indigo-500 p-4">
      F page
      <button onClick={() => setCount((prev) => prev + 1)} className="bg-yellow-800 ">Increment</button>
    </div>
  );
}

export default F;
