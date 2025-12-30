import React, { useEffect, useState } from "react";
import axios from "axios";
import EditMovieModal from "./EditMovieModal";
import AddMovie from "./AddMovie";
import "../css/Home.css";
import { useNavigate } from "react-router-dom";

export default function HomeManager() {
  const [movies, setMovies] = useState([]);
  const [stats, setStats] = useState({
    totalMovies: 0,
    totalFavorites: 0,
    topRated: 0,
    topRatedThreshold: 10,
    byCategory: [],
  });
  const [editMovie, setEditMovie] = useState(null);
  const [categories, setCategories] = useState([]);
  const [ages, setAges] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedAge, setSelectedAge] = useState("");
  const [mode, setMode] = useState("all"); // all | topRated | favorites
  const [favoriteUsers, setFavoriteUsers] = useState([]);
  const [showFavUsers, setShowFavUsers] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchMovies();
    fetchStats();
    fetchCategories();
    fetchAges();
  }, []);

  const fetchMovies = async () => {
    const res = await axios.get("/movies");
    setMovies(res.data);
  };

  const fetchStats = async () => {
    const res = await axios.get("/movies/stats");
    setStats(res.data);
  };

  const fetchCategories = async () => {
    const res = await axios.get("/movies/categories");
    setCategories(res.data);
  };

  const fetchAges = async () => {
    const res = await axios.get("/movies/ages");
    setAges(res.data);
  };

  const deleteMovie = async (id) => {
    if (window.confirm("Delete movie?")) {
      await axios.delete(`/movies/delete/${id}`);
      fetchMovies();
      fetchStats();
    }
  };

  const fetchFavoriteUsers = async (movieId) => {
    try {
      const res = await axios.get(`/favorites/users/${movieId}`);
      setFavoriteUsers(res.data);
      setShowFavUsers(movieId);
    } catch (err) {
      console.error("Error fetching favorite users", err);
    }
  };

  // فلترة الأفلام
  const filteredMovies = movies.filter((m) => {
    let valid = true;
    if (selectedCategory) valid = valid && m.category_id === Number(selectedCategory);
    if (selectedAge) valid = valid && m.age_id === Number(selectedAge);
    if (mode === "topRated") valid = valid && m.views > stats.topRatedThreshold;
    return valid;
  });

  return (
    <div className="manager-container">
      {/* 🔝 الإحصائيات */}
      <div className="stats-section">
        <div className="stat-card">🎬 Total Movies: {stats.totalMovies}</div>
        <div className="stat-card">❤️ Favorites Count: {stats.totalFavorites}</div>
        <div className="stat-card">
          ⭐ Top Rated (&gt; {stats.topRatedThreshold} views): {stats.topRated}
          <br />
          <input
            type="number"
            value={stats.topRatedThreshold}
            onChange={(e) =>
              setStats({ ...stats, topRatedThreshold: Number(e.target.value) })
            }
            style={{ width: "80px", marginTop: "5px" }}
          />
        </div>
        <div className="stat-card category-stat">
          📊 Movies by Category:
          <ul>
            {stats.byCategory.map((cat) => (
              <li key={cat.name}>
                {cat.name}: {cat.count}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 🔝 فلاتر */}
      <div className="filters-bar">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">🎬 All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <select value={selectedAge} onChange={(e) => setSelectedAge(e.target.value)}>
          <option value="">🧒 All Ages</option>
          {ages.map((a) => (
            <option key={a.id} value={a.id}>
              {a.label}
            </option>
          ))}
        </select>

        <button onClick={() => setMode("all")}>🏠 All Movies</button>
        <button onClick={() => setMode("topRated")}>⭐ Top Rated</button>
        <button onClick={() => setMode("favorites")}>❤️ Favorites</button>
        <button onClick={() => setShowAddModal(true)}>➕ Add Movie</button>
      </div>

      <h3 style={{ margin: "10px" }}>
        🎬 {filteredMovies.length} Movies Amount
      </h3>

      {/* 🔝 إذا كنت في وضع favorites بنعرض أكتر فيلم محبوب */}
      {mode === "favorites" && (
        <div className="stat-card" style={{ marginBottom: "20px" }}>
          {filteredMovies.length > 0 ? (
            (() => {
              const topFavMovie = [...filteredMovies].reduce((max, movie) =>
                (movie.favoritesCount || 0) > (max.favoritesCount || 0) ? movie : max
              , filteredMovies[0]);

              return (
                <p style={{ fontSize: "16px", fontWeight: "bold", color: "#aa3b9b" }}>
                  🏆 most fav movie: <b>{topFavMovie.movie_name}</b> 
                  ({topFavMovie.favoritesCount || 0} users)
                </p>
              );
            })()
          ) : (
            <p>no favourites movies</p>
          )}
        </div>
      )}

      {/* 🎬 عرض الأفلام */}
      <div className="movies-grid">
        {filteredMovies.map((movie) => (
          <div key={movie.id} className="movie-card">
            <img
              src={`http://localhost:5000/api${movie.image}`}
              alt={movie.movie_name}
              onClick={() => navigate(`/watch/${movie.movie_name}`)}
              style={{ cursor: "pointer" }}
            />
            <h3>{movie.movie_name}</h3>
            <p>👁 Views: {movie.views}</p>
            {mode === "favorites" && (
              <p
                style={{ cursor: "pointer", color: "blue" }}
                onClick={() => fetchFavoriteUsers(movie.id)}
              >
                ❤️ {movie.favoritesCount || 0} users
              </p>
            )}
            <button onClick={() => setEditMovie(movie)}>✏ Edit</button>
            <button onClick={() => deleteMovie(movie.id)}>🗑 Delete</button>
          </div>
        ))}
      </div>

      {/* ✏ Edit Movie Modal */}
      {editMovie && (
        <EditMovieModal
          movie={editMovie}
          categories={categories}
          ages={ages}
          onClose={() => setEditMovie(null)}
          onSaved={() => {
            setEditMovie(null);
            fetchMovies();
            fetchStats();
          }}
        />
      )}

      {/* ➕ Add Movie Modal */}
{showAddModal && (
  <div className="add-modal-overlay" onClick={() => setShowAddModal(false)}>
    <div className="add-modal" onClick={(e) => e.stopPropagation()}>
      <AddMovie
        categories={categories}
        ages={ages}
        onClose={() => setShowAddModal(false)}
        onSaved={() => {
          setShowAddModal(false);
          fetchMovies();
          fetchStats();
        }}
      />
    </div>
  </div>

      )}

      {/* 👥 Favorite Users Modal */}
      {showFavUsers && (
        <div className="modal-overlay" onClick={() => setShowFavUsers(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Users who favorited this movie</h2>
            <ul>
              {favoriteUsers.length > 0 ? (
                favoriteUsers.map((u) => <li key={u.id}>{u.email}</li>)
              ) : (
                <p>No users found</p>
              )}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
