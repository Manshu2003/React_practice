import axios from "axios";

function Axios() {
  const config = {
    url: "https://jsonplaceholder.typicode.com/users",
  };
  const FetchData = async () => {
    const data = await axios(config);
    console.log(data);
  };
  return (
    <div>
      <button onClick={FetchData}>Axios</button>
    </div>
  );
}

export default Axios;
