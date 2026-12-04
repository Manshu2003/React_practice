import { useMyContext } from "../MyContext.jsx";
function C() {
 const { count } = useMyContext();
  return <div className="bg-yellow-500 p-4">C page: {count}</div>;
}

export default C;
