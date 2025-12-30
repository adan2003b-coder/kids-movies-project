import React, { useEffect, useState } from "react";
import axios from "axios";
import "../css/Home.css";
import mailIcon from "../assets/mail.png";
import phoneIcon from "../assets/phone-call.png";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";

export default function HomeUser() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [age, setAge] = useState("");
  const [category, setCategory] = useState("");
  const [ages, setAges] = useState([]);
  const [categories, setCategories] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showTopRated, setShowTopRated] = useState(false);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchMovies();
    fetchFilters();
    if (user) fetchFavorites();
  }, [age, category]);

  const fetchMovies = async () => {
    const res = await axios.get("/movies");
    setMovies(res.data);
  };

  const fetchFilters = async () => {
    const ageRes = await axios.get("/movies/ages");
    const catRes = await axios.get("/movies/categories");
    setAges(ageRes.data);
    setCategories(catRes.data);
  };

  const fetchFavorites = async () => {
    const res = await axios.get(`/favorites/${user.email}`);
    setFavorites(res.data);
  };

  const toggleFavorite = async (movieId) => {
    await axios.post("/favorites/toggle", {
      movieId,
      email: user.email,
    });

    setFavorites((prev) => {
      const exists = prev.some((fav) => fav.movie_id === movieId);
      return exists
        ? prev.filter((fav) => fav.movie_id !== movieId)
        : [...prev, { movie_id: movieId }];
    });
  };

  const isFavorite = (movieId) => {
    return favorites.some((fav) => fav.movie_id === movieId || fav.id === movieId);
  };

  const displayedMovies = showFavorites
    ? movies.filter((m) => isFavorite(m.id))
    : movies;

  const filtered = displayedMovies.filter((m) => {
    return (
      (!showTopRated || m.views > 10) &&
      m.movie_name.toLowerCase().includes(search.toLowerCase()) &&
      (age ? m.age_id === Number(age) : true) &&
      (category ? m.category_id === Number(category) : true)
    );
  });

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <div className="header-left">
          <h1>KidMovies</h1>
        </div>

        <div className="header-center">
          <a onClick={() => { setShowFavorites(false); setShowTopRated(false); }} className="nav-link">🏠 Home</a>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="filter-select">
            <option value="">🎬 All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
          <select value={age} onChange={(e) => setAge(e.target.value)} className="filter-select">
            <option value="">🧒 All Ages</option>
            {ages.map((a) => (
              <option key={a.id} value={a.id}>{a.label}</option>
            ))}
          </select>
          <a onClick={() => { setShowFavorites(true); setShowTopRated(false); }} className="nav-link">❤️ Favorites</a>
          <a onClick={() => { setShowFavorites(false); setShowTopRated(true); }} className="nav-link">⭐ Top Rated</a>
        </div>

        <div className="header-right">
          <input
            type="text"
            className="search-bar"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={logout}>Logout</button>
        </div>
      </header>

      <div className="movies-grid">
        {filtered.map((movie) => (
          <div key={movie.id} className="movie-card">
            <div onClick={() => navigate(`/watch/${movie.movie_name}`)} style={{ cursor: "pointer" }}>
              <img src={`http://localhost:5000/api${movie.image}`} alt={movie.movie_name} />
              <h3>{movie.movie_name}</h3>
              <p>{movie.views} views</p>
            </div>
            <button
              onClick={() => toggleFavorite(movie.id)}
              className="favorite-button"
            >
              {isFavorite(movie.id) ? <FaHeart className="heart-icon active" /> : <FaRegHeart className="heart-icon" />}
            </button>
          </div>
        ))}
      </div>

      <footer className="home-footer">
        <div className="contact-info">
          <img src={mailIcon} alt="Mail" />
          <p>Email: <a href="mailto:Kidsmovies144@gmail.com">Kidsmovies144@gmail.com</a></p>
          <img src={phoneIcon} alt="Phone" />
          <p>Phone: <a href="tel:+0503298777">050-3298777</a></p>
        </div>
        <p>© 2025 Adan & Hala Movies</p>
      </footer>
    </div>
  );
}
