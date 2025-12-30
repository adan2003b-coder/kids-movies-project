import React, { useEffect, useState } from "react";
import axios from "axios";
import "../css/Home.css";
import Auth from "./Auth";
import userIcon from "../assets/user.png";
import mailIcon from "../assets/mail.png";
import phoneIcon from "../assets/phone-call.png";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [showAuth, setShowAuth] = useState(false);
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [age, setAge] = useState("");
  const [category, setCategory] = useState("");
  const [ages, setAges] = useState([]);
  const [categories, setCategories] = useState([]);
  const [showTopRated, setShowTopRated] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchMovies();
    fetchFilters();
  }, []);

  const fetchMovies = async () => {
    try {
      const res = await axios.get("/movies");
      setMovies(res.data);
    } catch (err) {
      console.error("Error fetching movies", err);
    }
  };

  const fetchFilters = async () => {
    try {
      const ageRes = await axios.get("/movies/ages");
      const catRes = await axios.get("/movies/categories");
      setAges(ageRes.data);
      setCategories(catRes.data);
    } catch (err) {
      console.error("Error fetching filters", err);
    }
  };

  const handleLoginSuccess = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user?.role === "manager") {
      navigate("/HomeManager");
    } else {
      navigate("/HomeUser");
    }
  };

  const filtered = movies.filter((m) => {
    return (
      (!showTopRated || m.views > 10) &&
      m.movie_name.toLowerCase().includes(search.toLowerCase()) &&
      (age ? m.age_id === Number(age) : true) &&
      (category ? m.category_id === Number(category) : true)
    );
  });

  return (
    <div className="home-container">
      <header className="home-header">
  {/* يسار: الشعار */}
  <div className="header-left">
    <h1>KidMovies</h1>
  </div>

  {/* وسط: التنقل + الفلاتر */}
  <div className="header-center"><div className="header-center">
  <a onClick={() => setShowTopRated(false)} className="nav-link">🏠 Home</a>

  <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    className="filter-select"
  >
    <option value="">🎬 All Categories</option>
    {categories.map((cat) => (
      <option key={cat.id} value={cat.id}>{cat.name}</option>
    ))}
  </select>

  <select
    value={age}
    onChange={(e) => setAge(e.target.value)}
    className="filter-select"
  >
    <option value="">🧒 All Ages</option>
    {ages.map((a) => (
      <option key={a.id} value={a.id}>{a.label}</option>
    ))}
  </select>

  <a onClick={() => setShowTopRated(true)} className="nav-link">⭐ Top Rated</a>
</div>

  </div>

  {/* يمين: البحث + أيقونة المستخدم */}
  <div className="header-right">
    <input
      type="text"
      className="search-bar"
      placeholder="Search..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
    <img
  src={userIcon}
  alt="User Icon"
  className="user-icon"
  onClick={() => setShowAuth(true)} // ✅ مهم!
/>

  </div>
</header>




      <div className="movies-grid">
        {filtered.map((movie) => (
          <div
            key={movie.id}
            className="movie-card"
            onClick={() => navigate(`/watch/${movie.movie_name}`)}
            style={{ cursor: "pointer" }}
          >
            <img
              src={`http://localhost:5000/api${movie.image}`}
              alt={movie.movie_name}
            />
            <h3>{movie.movie_name}</h3>
            <p>{movie.views} views</p>
          </div>
        ))}
      </div>

      {showAuth && (
        <div className="modal-overlay" onClick={() => setShowAuth(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <Auth
              onLogin={handleLoginSuccess}
              close={() => setShowAuth(false)}
            />
          </div>
        </div>
      )}

      <footer className="home-footer">
        <div className="contact-info">
          <img src={mailIcon} alt="Mail" />
          <p>
            Email:{" "}
            <a href="mailto:Kidsmovies144@gmail.com">Kidsmovies144@gmail.com</a>
          </p>
          <img src={phoneIcon} alt="Phone" />
          <p>
            Phone: <a href="tel:+0503298777">050-3298777</a>
          </p>
        </div>
        <p>© 2025 Adan & Hala Movies</p>
      </footer>
    </div>
  );
}
