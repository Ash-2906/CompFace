import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Home from "./components/Home";
import CDV from "./components/CDV";
import SV from "./components/SV";
import TR from "./components/TR";
import CV from "./components/CV";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cdv" element={<CDV />} />
        <Route path="/sv" element={<SV />} />
        <Route path="/tr" element={<TR />} />
        <Route path="/cv" element={<CV />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
