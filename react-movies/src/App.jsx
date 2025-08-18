import "./App.css";
import Home from "./pages/home";
import { Routes, Route } from "react-router-dom";
import MovieCard from "./components/MovieCard";
function App() {
  const movideNumber = 1;
  return (
    <main className="main-content">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </main>
  );
}

export default App;
