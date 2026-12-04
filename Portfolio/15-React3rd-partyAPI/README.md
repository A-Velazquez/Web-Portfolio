# React with API (local & 3rd party)

---

- Recreate the exercise we did in the previous entry of the portfolio, but now provide the information from a backend server.
- Use React-bootstrap elements to do a reactive design
- Now, on every card, instead of displaying the detail of the movie below the cards, redirect it to a new component that should be only displayed via react-router
- Make sure that the like/dislike functionality is still working.
- Also make sure that the user can still save the comments through different sessions; that is, make sure you save the entries in a Mongo instance.

---

## How to run

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Make sure MongoDB is running locally. If you use MongoDB Atlas, copy `.env.example` to `.env` and put your connection string in `MONGODB_URI`.

3. Start the backend and the React app together:

   ```bash
   npm run dev
   ```

4. Open http://localhost:5173

The backend runs on http://localhost:3000. The six movies are added to the database automatically the first time the server starts.
