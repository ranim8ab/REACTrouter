import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // ✅ Added React Router
import MovieList from "./MovieList";
import Filter from "./Filter";
import AddMovie from "./AddMovie";
import MovieDetail from "./MovieDetail"; // ✅ New component for movie description/trailer page
import "./App.css";

function App() {
  const [movies, setMovies] = useState([
    {
      title: "Interstellar",
      description:
        "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      posterURL:
        "https://m.media-amazon.com/images/I/71n6P6u7tKL._AC_SY679_.jpg",
      rating: 5,
      backClass: "interstellar_back",
      trailer: "https://www.youtube.com/embed/zSWdZVtXT7E", // ✅ Added trailer URL
    },
    {
      title: "Fractured",
      description:
        "A man becomes desperate to find his missing wife and daughter after a tragic hospital incident.",
      posterURL:
        "https://upload.wikimedia.org/wikipedia/en/f/f9/Fractured_2019_film.jpg",
      rating: 4,
      backClass: "fractured_back",
      trailer: "https://www.youtube.com/embed/7V5a0dR3qjM",
    },
    {
      title: "Inception",
      description:
        "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.",
      posterURL:
        "https://m.media-amazon.com/images/I/51s+uLqfGQL._AC_.jpg",
      rating: 5,
      backClass: "inception_back",
      trailer: "https://www.youtube.com/embed/YoHD9XEInc0",
    },
    // ... add other movies similarly
  ]);

  const [titleFilter, setTitleFilter] = useState(""); // ✅ For title search
  const [rateFilter, setRateFilter] = useState(0); // ✅ For rating filter

  return (
    <Router> {/* ✅ Wrap app with Router for navigation */}
      <Routes>
        {/* Home page route */}
        <Route
          path="/"
          element={
            <div className="App">
              <h1
                style={{
                  textAlign: "center",
                  color: "#ffd700",
                  margin: "20px 0",
                }}
              >
                My Movie App 🎬
              </h1>
              <Filter setTitleFilter={setTitleFilter} setRateFilter={setRateFilter} />
              <AddMovie movies={movies} setMovies={setMovies} />
              <MovieList
                movies={movies.filter(
                  (m) =>
                    m.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
                    m.rating >= rateFilter
                )}
              />
            </div>
          }
        />

        {/* Movie detail route */}
        <Route
          path="/movie/:title" // ✅ Dynamic route for each movie
          element={<MovieDetail movies={movies} />}
        />
      </Routes>
    </Router>
  );
}

export default App;

