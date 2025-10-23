import "./App.css";
import Main from "./components/Main";
import Header from "./components/Header";
// import { useState, useEffect } from "react";
function App() {
  
  // const [starWarsData, setStarWarsData] = useState(null);
  // const [count, setCount] = useState(1);
  // // console.log("Rendered!")

  // useEffect(() => {
  //   console.log("Effect Ran");
  //   console.log(count);
  //   fetch(`https://swapi.dev/api/people/${count}/`)
  //     .then((res) => res.json())
  //     .then((data) => setStarWarsData(data));
  // }, [count]);
  return (
    <>
    <Header />
    <Main />

      {/* <div>
        <button onClick={() => setCount((prev) => prev + 1)}>
          Get next character
        </button>
        <pre>{JSON.stringify(starWarsData, null, 2)}</pre>
      </div> */}
    </>
  );
}

export default App;
