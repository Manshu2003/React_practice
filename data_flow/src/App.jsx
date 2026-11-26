import "./App.css";
import Header from "./assets/components/Header";
import Footer from "./assets/components/Footer";
import Layout from "./assets/components/Layout";

import { useState } from "react";

function App() {
  const [data, setData] = useState("Manshu Jaiswal");

  function callbackFunction(newData) {
    setData(newData);
  }
  console.log(data);

  return (
    <>
      <Header func={callbackFunction} />
      <Layout data={data} />
      <Footer data={data} />
    </>
  );
}

export default App;
