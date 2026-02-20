export default function About() {
  return (
    <div className="about-page">
      <h1>About Movie Explorer</h1>

      <p>
        Movie Explorer is a React application that lets you search and explore movies
        and TV series. You can search for any title, filter by type, view detailed
        information, and save your favorite movies for later.
      </p>

      <h3>Features</h3>
      <p>
        ✅ Search movies by name <br />
        ✅ Filter by type (Movie / Series) <br />
        ✅ View full movie details <br />
        ✅ Add movies to Favorites <br />
        ✅ Remove movies from Favorites <br />
        ✅ Favorites saved in localStorage (persists on refresh)
      </p>

      <h3>API Used</h3>
      <p>
        This app uses the <b>OMDB API</b> (Open Movie Database) to fetch movie data.
        The API provides movie details such as title, year, genre, plot, rating, and poster.
      </p>
      <p>
        API URL: <code>https://www.omdbapi.com/</code>
      </p>

      <h3>Tech Stack</h3>
      <p>
        React, React Router, useState, useEffect, localStorage, OMDB API.
      </p>
    </div>
  );
}