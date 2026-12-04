import { useState } from "react";
import movies from "./data.js";
import MovieCard from "./components/MovieCard.jsx";
import MovieDetail from "./components/MovieDetail.jsx";
import "./App.css";

function App() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [comments, setComments] = useState({});

  function addComment(movie, name, comment) {
    const movieComments = comments[movie.episode] || [];

    setComments({
      ...comments,
      [movie.episode]: [...movieComments, { name: name, comment: comment }],
    });
  }

  return (
    <div className="app">
      <h1>Star Wars Movies</h1>

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.episode}
            movie={movie}
            onMore={() => setSelectedMovie(movie)}
          />
        ))}
      </div>

      {selectedMovie && (
        <MovieDetail
          key={selectedMovie.episode}
          movie={selectedMovie}
          comments={comments[selectedMovie.episode] || []}
          onAddComment={addComment}
        />
      )}
    </div>
  );
}

export default App;
