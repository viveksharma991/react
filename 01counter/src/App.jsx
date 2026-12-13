import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  let [counter, setCounter] = useState(5)
  //let counter = 5;
  const addvalue = () => {
    counter = counter + 1
  setCounter(counter)
  };
  const removeValue =()=>{
     counter = counter - 1
  setCounter(counter)
  }
  return (
    <>
      <h1>Hello vite</h1>
      <h2>Counter Value: {counter}</h2>
      <button onClick={addvalue}>Add Value</button>
      <button onClick={removeValue}>Remove Value</button>
    </>
  );
}

export default App;
