import axios from "axios";

function Basice() {
  const fetchData = async () => {
    //   const url = await fetch("https://jsonplaceholder.typicode.com/users");
    //   const data = await url.json();
    //   console.log(data);

    const axiosData = await axios.get(
      "https://jsonplaceholder.typicode.com/users",
    );
    console.log(axiosData);
  };
  return (
    <>
      <button onClick={fetchData}>Fetch Data</button>
    </>
  );
}

export default Basice;
