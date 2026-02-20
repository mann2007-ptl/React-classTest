import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

export default function Favorites() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const ids = JSON.parse(localStorage.getItem("fav")) || [];

    if (ids.length === 0) return;

    const fetchedMovies = [];
    let count = 0;

    ids.forEach((id) => {
      fetch(`https://www.omdbapi.com/?apikey=faefbd0e&i=${id}`)
        .then((res) => res.json())
        .then((data) => {
          fetchedMovies.push(data);
          count++;

          if (count === ids.length) {
            setMovies(fetchedMovies);
          }
        })
        .catch((err) => console.log(err));
    });
  }, []);

  if (movies.length === 0) {
    return <h2 style={{ marginTop: "50px", textAlign: "center" }}>No favorite movies added.</h2>;
  }

  return (
    <div className="container">
      <h1 style={{ margin: "20px 0" }}>My Favorites</h1>
      <div className="grid">
        {movies.map((m) => (
          <MovieCard key={m.imdbID} movie={m} />
        ))}
      </div>
    </div>
  );
}