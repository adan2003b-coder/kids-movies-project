import React, { useEffect, useState } from 'react';
import axios from 'axios';
import MovieCard from './MovieCard';

function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));
  const userEmail = user?.email;

  useEffect(() => {
    const fetchFavorites = async () => {
      const res = await axios.get(`/favorites/${userEmail}`);
      setFavorites(res.data);
    };
    if (userEmail) fetchFavorites();
  }, [userEmail]);

  const handleWatch = (name) => {
    window.location.href = `/watch/${name}`;
  };

  const handleRemove = async (movieId) => {
    await axios.delete('/favorites/remove', {
      data: { user_email: userEmail, movie_id: movieId },
    });
    const res = await axios.get(`/favorites/${userEmail}`);
    setFavorites(res.data);
  };

  return (
    <div className="favorites-page">
      <h2>Your Favorite Movies ❤️</h2>
      <div className="movies-grid">
        {favorites.map((movie) => (
          <MovieCard
            key={movie.movie_id || movie.id}
            movie={movie}
            onWatch={handleWatch}
            onFavorite={() => handleRemove(movie.movie_id || movie.id)}
            isFavorite={true}
          />
        ))}
      </div>
    </div>
  );
}

export default Favorites;
