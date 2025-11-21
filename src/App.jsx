import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import "./App.css";
import Books from "./components/Books";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Navigate to='/books'/>} />
        <Route path="/books/*" element={<Books />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
