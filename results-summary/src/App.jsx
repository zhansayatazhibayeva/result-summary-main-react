import { useEffect, useState } from "react";
import "./App.css";
import { LeftContainer } from "./components/LeftContainer";
import { RightContainer } from "./components/RightContainer";
function App() {
  const [info, setInfo] = useState([]);

  useEffect(() => {
    fetch("./data.json")
      .then((response) => response.json())
      .then((data) => {
        setInfo(data);
      })
      .catch((error) => console.error("Error loading data", error));
  });
  return (
    <>
      <div className="container">
        <RightContainer info={info} />
        <LeftContainer info={info} />
      </div>
    </>
  );
}

export default App;
