import { useState } from "react";
import { Link } from "react-router-dom";
import { Button, Card } from "react-bootstrap";

function MovieCard({ movie, onVote }) {
  const [hovered, setHovered] = useState(false);
  const character = movie.best_character;

  const isGood =
    character.affiliation === "Jedi" || character.affiliation === "Rebellion";
  const color = isGood ? "primary" : "danger";
  const backgroundColor = isGood ? "#0d6efd" : "#dc3545";

  let logo = "/images/empire.png";
  if (character.affiliation === "Jedi") logo = "/images/jedi.png";
  if (character.affiliation === "Rebellion") logo = "/images/rebel.png";
  if (character.affiliation === "Sith") logo = "/images/sith.png";

  return (
    <Card
      className={"h-100 movie-card border-" + (hovered ? color : "secondary")}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Card.Img
        className="movie-image"
        src={hovered ? logo : "/images/" + movie.poster}
        alt={hovered ? character.affiliation : movie.title}
        style={{
          backgroundColor: hovered ? backgroundColor : "#eeeeee",
          objectFit: hovered ? "contain" : "cover",
        }}
      />

      <Card.Body className="d-flex flex-column">
        <Card.Title>{movie.title}</Card.Title>
        <Card.Subtitle className="mb-3 text-muted">{movie.year}</Card.Subtitle>

        <Button
          as={Link}
          to={"/movies/" + movie.episode}
          variant="dark"
          className="mb-3"
        >
          More...
        </Button>

        <div className="d-flex gap-2 mt-auto">
          <Button
            className="flex-fill"
            variant="outline-success"
            onClick={() => onVote(movie.episode, "like")}
          >
            Like ({movie.likes})
          </Button>
          <Button
            className="flex-fill"
            variant="outline-danger"
            onClick={() => onVote(movie.episode, "dislike")}
          >
            Dislike ({movie.dislikes})
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;
