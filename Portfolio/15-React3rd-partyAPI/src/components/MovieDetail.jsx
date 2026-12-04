import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Alert,
  Button,
  Card,
  Col,
  Form,
  ListGroup,
  Row,
  Spinner,
} from "react-bootstrap";

function MovieDetail() {
  const { episode } = useParams();
  const [movie, setMovie] = useState(null);
  const [comments, setComments] = useState([]);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadMovie() {
      try {
        const movieResponse = await fetch("/api/movies/" + episode);
        const commentsResponse = await fetch(
          "/api/movies/" + episode + "/comments"
        );

        if (!movieResponse.ok || !commentsResponse.ok) {
          throw new Error("Could not load the movie.");
        }

        const movieData = await movieResponse.json();
        const commentsData = await commentsResponse.json();

        setMovie(movieData);
        setComments(commentsData);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadMovie();
  }, [episode]);

  async function addComment(event) {
    event.preventDefault();

    if (name.trim() === "" || comment.trim() === "") {
      return;
    }

    try {
      const response = await fetch("/api/movies/" + episode + "/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name, comment: comment }),
      });

      if (!response.ok) {
        throw new Error("Could not save the comment.");
      }

      const newComment = await response.json();
      setComments([...comments, newComment]);
      setName("");
      setComment("");
      setError("");
    } catch (error) {
      setError(error.message);
    }
  }

  if (loading) {
    return (
      <div className="text-center my-5">
        <Spinner animation="border" />
      </div>
    );
  }

  if (!movie) {
    return (
      <div>
        <Alert variant="danger">{error || "Movie not found."}</Alert>
        <Button as={Link} to="/" variant="dark">
          Back to movies
        </Button>
      </div>
    );
  }

  const character = movie.best_character;
  const isGood =
    character.affiliation === "Jedi" || character.affiliation === "Rebellion";
  const color = isGood ? "primary" : "danger";

  return (
    <div>
      <Button as={Link} to="/" variant="outline-dark" className="mb-4">
        Back to movies
      </Button>

      {error && <Alert variant="danger">{error}</Alert>}

      <h1 className="mb-4">{movie.title}</h1>

      <Row className="g-4">
        <Col md={5}>
          <Card>
            <Card.Img
              className="character-image"
              src={"/images/" + character.image}
              alt={character.name}
            />
          </Card>
        </Col>

        <Col md={7}>
          <h2>{character.name}</h2>
          <p className={"fw-bold text-" + color}>{character.affiliation}</p>
          <p>{character.bio}</p>
        </Col>
      </Row>

      <hr className="my-4" />

      <h3>Comments</h3>

      {comments.length === 0 && <p>No comments yet.</p>}

      <ListGroup className="mb-4">
        {comments.map((item) => (
          <ListGroup.Item key={item._id}>
            <strong>{item.name}</strong>
            <p className="mb-0">{item.comment}</p>
          </ListGroup.Item>
        ))}
      </ListGroup>

      <Card>
        <Card.Body>
          <Card.Title>Add a comment</Card.Title>

          <Form onSubmit={addComment}>
            <Form.Group className="mb-3" controlId="commentName">
              <Form.Label>Your name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="commentText">
              <Form.Label>Your comment</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Your comment"
                value={comment}
                onChange={(event) => setComment(event.target.value)}
              />
            </Form.Group>

            <Button type="submit" variant="dark">
              Add comment
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}

export default MovieDetail;
