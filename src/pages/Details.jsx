import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Details() {
  const { id } = useParams();      
  const [movie, setMovie] = useState({});

  useEffect(() => {

    fetch(`https://www.omdbapi.com/?apikey=faefbd0e&i=${id}`)
      .then((response) => response.json())
      .then((data) => {
        setMovie(data);
      })
      .catch((error) => console.log("Error:", error));
  }, [id]); 

  return (
    <div className="details">
      <img src={movie.Poster} alt={movie.Title} />

      <div>
        <h2>{movie.Title}</h2>
        <p><b>Year:</b> {movie.Year}</p>
        <p><b>Genre:</b> {movie.Genre}</p>
        <p><b>Plot:</b> {movie.Plot}</p>
      </div>
    </div>
  );
}