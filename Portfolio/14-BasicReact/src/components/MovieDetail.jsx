import { useState } from "react";

function MovieDetail({ movie, comments, onAddComment }) {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");

  const character = movie.best_character;

  function handleSubmit(event) {
    event.preventDefault();

    if (name.trim() === "" || comment.trim() === "") {
      return;
    }

    onAddComment(movie, name, comment);
    setName("");
    setComment("");
  }

  return (
    <div className="movie-detail">
      <h2>{movie.title}</h2>

      <div className="character">
        <img
          src={"/images/" + character.image}
          alt={character.name}
          className="character-image"
        />

        <div className="character-info">
          <h3>{character.name}</h3>
          <p className="affiliation">{character.affiliation}</p>
          <p>{character.bio}</p>
        </div>
      </div>

      <div className="comments">
        <h3>Comments</h3>

        {comments.length === 0 && <p>No comments yet.</p>}

        {comments.map((item, index) => (
          <div className="comment" key={index}>
            <h4>{item.name}</h4>
            <p>{item.comment}</p>
          </div>
        ))}
      </div>

      <form className="comment-form" onSubmit={handleSubmit}>
        <h3>Add a comment</h3>

        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <textarea
          placeholder="Your comment"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        ></textarea>

        <button type="submit">Add comment</button>
      </form>
    </div>
  );
}

export default MovieDetail;
