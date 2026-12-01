import "./App.css";

function App() {
  // const name = ["John", "Doe", "Smith", "Jane", "Emily"];

  // const arr = [
  //   {
  //     id: 1,
  //     name: "John",
  //     age: 25,
  //   },
  //   {
  //     id: 2,
  //     name: "Doe",
  //     age: 30,
  //   },
  //   {
  //     id: 3,
  //     name: "Smith",
  //     age: 28,
  //   },
  // ];

  const data = [
    ["John", 25],
    ["Doe", 30],
    ["Smith", 28],
    ["Jane", 22],
    ["Emily", 27],
  ];

  return (
    <>
      {/* <div>
        {name.map((item) => {
          return <h1 key={item}>{item}</h1>;
        })}
      </div> */}

      {/* <div>
        {arr.map((item) => {
          return (
            <h1 key={item.id}>
              {item.name} is {item.age} years old.
            </h1>
          );
        })}
      </div> */}

      <div>
        {data.map((item, index) => {
          return (
            <h1 key={index}>
              {item[0]} is {item[1]} years old.
            </h1>
          );
        })}
      </div>
    </>
  );
}

export default App;
