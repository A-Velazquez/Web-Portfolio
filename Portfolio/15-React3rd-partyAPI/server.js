require("dotenv").config();
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const movies = require("./data/movies");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const mongoUrl =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/starwars";

const characterSchema = new mongoose.Schema(
  {
    name: String,
    affiliation: String,
    image: String,
    bio: String,
  },
  { _id: false }
);

const movieSchema = new mongoose.Schema({
  episode: String,
  title: String,
  year: Number,
  poster: String,
  best_character: characterSchema,
  likes: { type: Number, default: 0 },
  dislikes: { type: Number, default: 0 },
});
movieSchema.set("strictQuery", true);

const commentSchema = new mongoose.Schema({
  episode: String,
  name: String,
  comment: String,
  date: { type: Date, default: Date.now },
});
commentSchema.set("strictQuery", true);

const Movie = mongoose.model("Movie", movieSchema);
const Comment = mongoose.model("Comment", commentSchema);

app.get("/", (req, res) => {
  res.send("The Star Wars API is running. Open http://localhost:5173 for the app.");
});

app.get("/api/movies", async (req, res) => {
  try {
    const list = await Movie.find().sort({ episode: 1 });
    res.json(list);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not load the movies." });
  }
});

app.get("/api/movies/:episode", async (req, res) => {
  try {
    const movie = await Movie.findOne({ episode: req.params.episode });

    if (!movie) {
      return res.status(404).json({ message: "Movie not found." });
    }

    res.json(movie);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not load the movie." });
  }
});

app.put("/api/movies/:episode/like", async (req, res) => {
  try {
    const movie = await Movie.findOneAndUpdate(
      { episode: req.params.episode },
      { $inc: { likes: 1 } },
      { new: true }
    );

    if (!movie) {
      return res.status(404).json({ message: "Movie not found." });
    }

    res.json(movie);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not save the like." });
  }
});

app.put("/api/movies/:episode/dislike", async (req, res) => {
  try {
    const movie = await Movie.findOneAndUpdate(
      { episode: req.params.episode },
      { $inc: { dislikes: 1 } },
      { new: true }
    );

    if (!movie) {
      return res.status(404).json({ message: "Movie not found." });
    }

    res.json(movie);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not save the dislike." });
  }
});

app.get("/api/movies/:episode/comments", async (req, res) => {
  try {
    const list = await Comment.find({ episode: req.params.episode }).sort({
      date: 1,
    });
    res.json(list);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not load the comments." });
  }
});

app.post("/api/movies/:episode/comments", async (req, res) => {
  const name = (req.body.name || "").trim();
  const comment = (req.body.comment || "").trim();

  if (!name || !comment) {
    return res.status(400).json({ message: "Name and comment are required." });
  }

  try {
    const movie = await Movie.findOne({ episode: req.params.episode });

    if (!movie) {
      return res.status(404).json({ message: "Movie not found." });
    }

    const savedComment = await Comment.create({
      episode: req.params.episode,
      name: name,
      comment: comment,
    });

    res.status(201).json(savedComment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not save the comment." });
  }
});

app.use((req, res) => {
  res.status(404).json({ message: "Page not found." });
});

async function start() {
  try {
    await mongoose.connect(mongoUrl);

    const movieCount = await Movie.countDocuments();

    if (movieCount === 0) {
      await Movie.insertMany(movies);
    }

    const port = process.env.PORT || 3000;

    app.listen(port, () => {
      console.log("Server listening on port " + port);
    });
  } catch (error) {
    console.error("Could not start the server:", error.message);
  }
}

start();
