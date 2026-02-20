import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  const addFavorite = () => {
    let fav = JSON.parse(localStorage.getItem("fav")) || [];

    if (!fav.includes(movie.imdbID)) {
      fav.push(movie.imdbID);
      localStorage.setItem("fav", JSON.stringify(fav));
      alert("Added to Favorites");
    }
  };

  return (
    <div className="card">
      <Link to={`/movie/${movie.imdbID}`} className="card-img-wrap">
        <img src={movie.Poster} alt={movie.Title} />
        <div className="card-overlay" />
        <div className="card-overlay-label">View Details</div>
      </Link>
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>

      <button onClick={addFavorite}>Favorite</button>
    </div>
  );
}

export default MovieCard;