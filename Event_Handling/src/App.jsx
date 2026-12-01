import "./App.css";


function App() {
  // function handleClick(name) {
  //   console.log(`Hello, ${name}!`);
  // }

  function ParentComponent() {
  
      alert("Hello from Parent Component!");
  }
    function handleChild(e) {
      e.stopPropagation(); // Prevent event from bubbling up to parent
      alert("Hello from Child Component!");
    }
  
    return (
      <>
        {/* <button
        onClick={() => {
          handleClick("Manshu");
        }}
      >
        Click me
      </button> */}
        <div onClick={ParentComponent}>
          <button onClick={handleChild}>Click child</button>
        </div>
      </>
    );
  }


export default App;
