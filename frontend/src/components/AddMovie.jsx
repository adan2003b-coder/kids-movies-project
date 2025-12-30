import React, { useState, useEffect } from "react";
import axios from "axios";
import "../css/Home.css"; // نستخدم نفس الستايل تبع المودالات

function AddMovie({ categories, ages, onClose, onSaved }) {
  const [movieName, setMovieName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [age, setAge] = useState("");
  const [imagePoster, setImagePoster] = useState(null);
  const [videoPoster, setVideoPoster] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!imagePoster || !videoPoster) {
      return alert("⚠️ Please upload both image and video poster.");
    }

    const formData = new FormData();
    formData.append("movie_name", movieName);
    formData.append("description", description);
    formData.append("category_id", category);
    formData.append("age_id", age);
    formData.append("imagePoster", imagePoster);
    formData.append("videoPoster", videoPoster);

    try {
      await axios.post("/movies/add", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("✅ Movie added successfully!");
      onSaved && onSaved(); // عشان نرجع نعمل refresh للقائمة
    } catch (err) {
      console.error(err);
      alert("❌ Failed to add movie.");
    }
  };

  return (
    <div className="add-modal">
      {/* زر إغلاق */}
      <button className="close-btn" onClick={onClose}>
        ✖
      </button>

      <h3>➕ Add New Movie</h3>

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <input
          type="text"
          placeholder="Movie Name"
          value={movieName}
          onChange={(e) => setMovieName(e.target.value)}
          required
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <select value={age} onChange={(e) => setAge(e.target.value)} required>
          <option value="">Select Age</option>
          {ages.map((a) => (
            <option key={a.id} value={a.id}>
              {a.label}
            </option>
          ))}
        </select>

        <label>📷 Image Poster</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImagePoster(e.target.files[0])}
          required
        />

        <label>🎥 Video Poster</label>
        <input
          type="file"
          accept="video/*"
          onChange={(e) => setVideoPoster(e.target.files[0])}
          required
        />

        <div className="add-modal-buttons">
          <button type="submit">✅ Add Movie</button>
          <button type="button" onClick={onClose}>
            ❌ Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddMovie;
