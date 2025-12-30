const db = require('../config/db');

// إضافة فيلم للمفضلة
exports.addFavorite = (req, res) => {
  const { user_email, movie_id } = req.body;

  const query = 'INSERT INTO favorites (user_email, movie_id) VALUES (?, ?)';
  db.query(query, [user_email, movie_id], (err, result) => {
    if (err) {
      console.error('Error adding favorite:', err);
      return res.status(500).json({ message: 'Error adding favorite' });
    }
    res.status(201).json({ message: 'Favorite added successfully' });
  });
};

// حذف فيلم من المفضلة
exports.removeFavorite = (req, res) => {
  const { user_email, movie_id } = req.body;

  const query = 'DELETE FROM favorites WHERE user_email = ? AND movie_id = ?';
  db.query(query, [user_email, movie_id], (err, result) => {
    if (err) {
      console.error('Error removing favorite:', err);
      return res.status(500).json({ message: 'Error removing favorite' });
    }
    res.status(200).json({ message: 'Favorite removed successfully' });
  });
};

// جلب الأفلام المفضلة لمستخدم معيّن
exports.getFavorites = (req, res) => {
  const user_email = req.params.user_email;

  const query = `
    SELECT m.* FROM favorites f
    JOIN movies m ON f.movie_id = m.id
    WHERE f.user_email = ?
  `;
  db.query(query, [user_email], (err, results) => {
    if (err) {
      console.error('Error fetching favorites:', err);
      return res.status(500).json({ message: 'Error fetching favorites' });
    }
    res.status(200).json(results);
  });
};
