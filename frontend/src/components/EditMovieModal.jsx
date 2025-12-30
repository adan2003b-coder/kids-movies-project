import React, { useState } from "react";
import axios from "axios";

export default function EditMovieModal({ movie, categories, ages, onClose, onSaved }) {
  const [formData, setFormData] = useState({
    movie_name: movie.movie_name,
    description: movie.description,
    category_id: movie.category_id,
    age_id: movie.age_id,
    imagePoster: null,
    videoPoster: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("movie_name", formData.movie_name);
    data.append("description", formData.description);
    data.append("category_id", formData.category_id);
    data.append("age_id", formData.age_id);
    if (formData.imagePoster) data.append("imagePoster", formData.imagePoster);
    if (formData.videoPoster) data.append("videoPoster", formData.videoPoster);

    await axios.put(`/movies/update/${movie.id}`, data);
    onSaved(); // يحدث الصفحة ويغلق المودال
  };

  return (
    <div className="edit-modal-overlay">
      <div className="edit-modal">
        <button className="close-btn" onClick={onClose}>×</button>
        <h3>Edit Movie</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="movie_name"
            value={formData.movie_name}
            onChange={handleChange}
            placeholder="Movie Name"
            required
          />
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description"
            required
          />
          <select
            name="category_id"
            value={formData.category_id}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
          <select
            name="age_id"
            value={formData.age_id}
            onChange={handleChange}
            required
          >
            <option value="">Select Age Group</option>
            {ages.map((age) => (
              <option key={age.id} value={age.id}>{age.label}</option>
            ))}
          </select>

          <label>Change Image (optional):</label>
          <input
            type="file"
            name="imagePoster"
            accept="image/*"
            onChange={handleChange}
          />

          <label>Change Video (optional):</label>
          <input
            type="file"
            name="videoPoster"
            accept="video/*"
            onChange={handleChange}
          />

          <div className="edit-modal-buttons">
            <button type="submit">💾 Save</button>
            <button type="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
