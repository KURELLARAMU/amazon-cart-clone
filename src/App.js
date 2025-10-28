import React from "react";
import "./App.css";
import NewApp from './components/NewApp';
// import './components/ProductPreview';

// import NewApp from "./components/NewApp"; // ✅ Capitalized name for React component

function App() {
  return (
    <div className="App">
      <NewApp />
    </div>
  );
}

export default App;
