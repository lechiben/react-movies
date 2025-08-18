import MovieCard from "../components/MovieCard";
import { useState } from "react";

function Home() {
  // state
  const [searchQuerry, setSearchQuery] = useState("");

  const movies = [
    { id: 1, title: "Milly", release_date: "2020" },
    { id: 2, title: "2", release_date: "2020" },
    { id: 3, title: "3", release_date: "2020" },
    { id: 4, title: "4", release_date: "2020" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    alert(searchQuery);
    setSearchQuery("----");
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={searchQuerry}
          onChange={(e) => setSearchQuerry(e.target.value)}
        />
        <button type="submit" className="search">
          Search
        </button>
      </form>

      <div className="movies-grid">
        {/* map/ render every single movie from the array onto the movide card */}
        {movies.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
    </div>
  );
}

export default Home;
