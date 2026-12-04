import { useEffect, useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import { Alert, Container, Navbar } from "react-bootstrap";
import Home from "./components/Home.jsx";
import MovieDetail from "./components/MovieDetail.jsx";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadMovies() {
      try {
        const response = await fetch("/api/movies");

        if (!response.ok) {
          throw new Error("Could not load the movies.");
        }

        const data = await response.json();
        setMovies(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadMovies();
  }, []);

  function updateMovie(updatedMovie) {
    setMovies((currentMovies) =>
      currentMovies.map((movie) =>
        movie.episode === updatedMovie.episode ? updatedMovie : movie
      )
    );
  }

  async function vote(episode, type) {
    try {
      const response = await fetch("/api/movies/" + episode + "/" + type, {
        method: "PUT",
      });

      if (!response.ok) {
        throw new Error("Could not save your vote.");
      }

      const updatedMovie = await response.json();
      updateMovie(updatedMovie);
      setError("");
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark" className="mb-4">
        <Container>
          <Navbar.Brand as={Link} to="/">
            Star Wars Fandom
          </Navbar.Brand>
        </Container>
      </Navbar>

      <Container className="pb-5">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                movies={movies}
                loading={loading}
                error={error}
                onVote={vote}
              />
            }
          />
          <Route path="/movies/:episode" element={<MovieDetail />} />
          <Route
            path="*"
            element={<Alert variant="warning">Page not found.</Alert>}
          />
        </Routes>
      </Container>
    </>
  );
}

export default App;
