import { Alert, Col, Row, Spinner } from "react-bootstrap";
import MovieCard from "./MovieCard.jsx";

function Home({ movies, loading, error, onVote }) {
  if (loading) {
    return (
      <div className="text-center my-5">
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <>
      <h1 className="text-center mb-4">Star Wars Movies</h1>

      {error && <Alert variant="danger">{error}</Alert>}

      <Row className="g-4">
        {movies.map((movie) => (
          <Col xs={12} sm={6} lg={4} key={movie.episode}>
            <MovieCard movie={movie} onVote={onVote} />
          </Col>
        ))}
      </Row>
    </>
  );
}

export default Home;
