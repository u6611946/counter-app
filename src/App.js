import { HashRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Done from "./Done";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/done" element={<Done />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
