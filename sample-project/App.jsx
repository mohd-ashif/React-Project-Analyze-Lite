import React, { useState, useEffect, createContext } from "react";

const ThemeContext = createContext();

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log(count);
  }, [count]);

  return (
    <div>
      <h1>{count}</h1>
    </div>
  );
}

export default App;
