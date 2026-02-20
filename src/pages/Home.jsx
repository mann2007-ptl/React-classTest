import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";


export default function () {

  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("batman");
  const [type, setType] = useState("");

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?apikey=faefbd0e&s=${search}&type=${type}`)
      .then((response) => response.json())
      .then((data) => {
        setMovies(data.Search || []);
      })
      .catch((error) => console.log("Error :- ", error));
  }, [search, type])

  return (
    <div className="container">
      <h1 style={{ margin: '20px 0' }}>Movie Explorer</h1>
      <input
        type="text"
        placeholder="Search Movie"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="">All</option>
        <option value="movie">Movie</option>
        <option value="series">Series</option>
      </select>

      <div className="grid">
        {movies.map((m) => (
          <MovieCard key={m.imdbID} movie={m} />
        ))}
      </div>
    </div>
  )
}
