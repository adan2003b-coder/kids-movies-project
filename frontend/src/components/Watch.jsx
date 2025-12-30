import React, { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import '../css/Home.css';

function Watch() {
  const { name } = useParams();
  const [movie, setMovie] = useState(null);
  const [category, setCategory] = useState('');
  const [ageLabel, setAgeLabel] = useState('');
  const videoRef = useRef(null);
  const hasCounted = useRef(false); // ✅ للتأكد إننا نحسب مرة وحدة فقط

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await axios.get(`/movies/get-by-name/${encodeURIComponent(name)}`);
        setMovie(res.data);

        const [catRes, ageRes] = await Promise.all([
          axios.get('/movies/categories'),
          axios.get('/movies/ages'),
        ]);

        const foundCat = catRes.data.find((cat) => cat.id === res.data.category_id);
        const foundAge = ageRes.data.find((age) => age.id === res.data.age_id);

        setCategory(foundCat?.name || '');
        setAgeLabel(foundAge?.label || '');
      } catch (err) {
        console.error("Failed to load movie:", err);
      }
    };

    fetchMovie();
  }, [name]);

  const scrollToVideo = () => {
    videoRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePlay = async () => {
    if (!hasCounted.current && movie?.id) {
      try {
        await axios.post(`/movies/increment-views/${movie.id}`);
        hasCounted.current = true;
        console.log("✅ View counted!");
      } catch (err) {
        console.error("❌ Failed to count view:", err);
      }
    }
  };

  if (!movie) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</p>;

  return (
    <div className="page-background">
      <div className="watch-page">
        <div className="watch-header">
          <img
            src={`http://localhost:5000/api${movie.image}`}
            alt={movie.movie_name}
            className="watch-poster"
          />
          <div className="watch-info">
            <h1>{movie.movie_name}</h1>
            <p><strong>Category:</strong> {category}</p>
            <p><strong>Age Rating:</strong> {ageLabel}</p>
            <p><strong>Description:</strong> {movie.description}</p>
            <button onClick={scrollToVideo} className="watch-btn">▶ Watch Now</button>
          </div>
        </div>
      </div>

      <div ref={videoRef} className="watch-video-container">
        <video
          src={`http://localhost:5000/api${movie.mp3}`}
          controls
          className="watch-video"
          onPlay={handlePlay} // ✅ تحديث المشاهدة عند أول Play
        />
      </div>
    </div>
  );
}

export default Watch;
