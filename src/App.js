import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./components/Home";
import AutoGrid from "./components/AutoGrid";
import Task2 from "./components/task2";


function App() {
  return (
    <BrowserRouter basename="/my-app">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/task1" element={<AutoGrid />} />
        <Route path="/task2" element={<Task2 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;