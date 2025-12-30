const express = require('express');
const router = express.Router();
const favoriteController = require('../controllers/favoriteController');
const db = require('../config/db');

// دوال موجودة مسبقًا
router.post('/add', favoriteController.addFavorite);
router.delete('/remove', favoriteController.removeFavorite);
router.get('/:user_email', favoriteController.getFavorites);

// ✅ الدالة الجديدة: toggle favorite
router.post('/toggle', (req, res) => {
  const { email, movieId } = req.body;

  const checkQuery = 'SELECT * FROM favorites WHERE user_email = ? AND movie_id = ?';
  db.query(checkQuery, [email, movieId], (err, results) => {
    if (err) return res.status(500).json({ message: 'Error checking favorite' });

    if (results.length > 0) {
      const deleteQuery = 'DELETE FROM favorites WHERE user_email = ? AND movie_id = ?';
      db.query(deleteQuery, [email, movieId], (err) => {
        if (err) return res.status(500).json({ message: 'Error removing favorite' });
        res.json({ message: 'Removed from favorites' });
      });
    } else {
      const insertQuery = 'INSERT INTO favorites (user_email, movie_id) VALUES (?, ?)';
      db.query(insertQuery, [email, movieId], (err) => {
        if (err) return res.status(500).json({ message: 'Error adding favorite' });
        res.json({ message: 'Added to favorites' });
      });
    }
  });
});

module.exports = router;
