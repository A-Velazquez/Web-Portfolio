import { useState } from "react";

function MovieCard({ movie, onMore }) {
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);
  const [hovered, setHovered] = useState(false);

  const character = movie.best_character;
  const isGood =
    character.affiliation === "Jedi" || character.affiliation === "Rebellion";
  const color = isGood ? "blue" : "red";

  let logo = "empire.png";
  if (character.affiliation === "Jedi") logo = "jedi.png";
  if (character.affiliation === "Rebellion") logo = "rebel.png";
  if (character.affiliation === "Sith") logo = "sith.png";

  return (
    <div
      className="movie-card"
      style={{ borderColor: hovered ? color : "#dddddd" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        className="movie-image"
        src={hovered ? "/images/" + logo : "/images/" + movie.poster}
        alt={hovered ? character.affiliation : movie.title}
        style={{
          backgroundColor: hovered ? color : "#eeeeee",
          objectFit: hovered ? "contain" : "cover",
        }}
      />

      <div className="movie-body">
        <h2>{movie.title}</h2>
        <p className="year">{movie.year}</p>

        <button className="more-button" onClick={onMore}>
          More...
        </button>

        <div className="votes">
          <button onClick={() => setLikes(likes + 1)}>Like ({likes})</button>
          <button onClick={() => setDislikes(dislikes + 1)}>
            Dislike ({dislikes})
          </button>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
