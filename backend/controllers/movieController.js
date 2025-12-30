const db = require('../config/db');
const path = require('path');
const fs = require('fs');

/* ================================
   🎬 Movies CRUD
================================ */


exports.getMovies = (req, res) => {
  const sql = `
    SELECT m.*, 
           (SELECT COUNT(*) FROM favorites f WHERE f.movie_id = m.id) AS favoritesCount
    FROM movies m
  `;
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching movies:", err);
      return res.status(500).send(err);
    }
    res.json(results);
  });
};


// ✅ Get movie by ID
exports.getMovieById = (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM movies WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).send(err);
    if (results.length === 0) return res.status(404).send("Movie not found");
    res.json(results[0]);
  });
};

// ✅ Get movie by Name
exports.getMovieByName = (req, res) => {
  const { name } = req.params;
  db.query("SELECT * FROM movies WHERE movie_name = ?", [name], (err, results) => {
    if (err) return res.status(500).send(err);
    if (results.length === 0) return res.status(404).send("Movie not found");
    res.json(results[0]);
  });
};

// ✅ Search movie by name (?q=)
exports.searchMovieByName = (req, res) => {
  const search = `%${req.query.q || ''}%`;
  db.query('SELECT * FROM movies WHERE movie_name LIKE ?', [search], (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
};

// ✅ Get all ages
exports.getAllAges = (req, res) => {
  db.query("SELECT * FROM ages", (err, results) => {
    if (err) return res.status(500).send("Error fetching ages");
    res.json(results);
  });
};

// ✅ Get all categories
exports.getAllCategories = (req, res) => {
  db.query("SELECT * FROM categories", (err, results) => {
    if (err) return res.status(500).send("Error fetching categories");
    res.json(results);
  });
};

// ✅ Add movie
exports.addMovie = (req, res) => {
  const { movie_name, description, category_id, age_id } = req.body;
  const imagePoster = req.files?.imagePoster;
  const videoPoster = req.files?.videoPoster;

  if (!imagePoster || !videoPoster) {
    return res.status(400).send('Both image and video posters are required.');
  }

  const imagePath = `/uploads/${Date.now()}_${imagePoster.name}`;
  const videoPath = `/uploads/${Date.now()}_${videoPoster.name}`;

  const uploadDir = path.join(__dirname, '..', 'uploads');
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  imagePoster.mv(path.join(__dirname, '..', imagePath), (err) => {
    if (err) return res.status(500).send('Image upload failed.');

    videoPoster.mv(path.join(__dirname, '..', videoPath), (err) => {
      if (err) return res.status(500).send('Video upload failed.');

      db.query(
        'INSERT INTO movies (movie_name, description, category_id, age_id, image, mp3, views) VALUES (?, ?, ?, ?, ?, ?, 0)',
        [movie_name, description, category_id, age_id, imagePath, videoPath],
        (err) => {
          if (err) return res.status(500).send('Error adding movie.');
          res.send('🎬 Movie added successfully!');
        }
      );
    });
  });
};

// ✅ Update movie
exports.updateMovie = (req, res) => {
  const { id } = req.params;
  const { movie_name, description, category_id, age_id } = req.body;
  const imagePoster = req.files?.imagePoster;
  const videoPoster = req.files?.videoPoster;

  db.query('SELECT image, mp3 FROM movies WHERE id=?', [id], (err, results) => {
    if (err || results.length === 0) return res.status(404).json({ message: 'Movie not found' });

    let imagePath = results[0].image;
    let videoPath = results[0].mp3;
    let tasks = 0;
    const done = () => {
      tasks--;
      if (tasks <= 0) {
        db.query(
          'UPDATE movies SET movie_name=?, description=?, category_id=?, age_id=?, image=?, mp3=? WHERE id=?',
          [movie_name, description, category_id, age_id, imagePath, videoPath, id],
          (err) => {
            if (err) return res.status(500).json({ message: 'Failed to update movie' });
            res.json({ message: '✅ Movie updated successfully' });
          }
        );
      }
    };

    if (imagePoster) {
      tasks++;
      const newImage = `/uploads/${Date.now()}_${imagePoster.name}`;
      imagePoster.mv(path.join(__dirname, '..', newImage), (err) => {
        if (!err) {
          fs.unlink(path.join(__dirname, '..', results[0].image), () => {});
          imagePath = newImage;
        }
        done();
      });
    }

    if (videoPoster) {
      tasks++;
      const newVideo = `/uploads/${Date.now()}_${videoPoster.name}`;
      videoPoster.mv(path.join(__dirname, '..', newVideo), (err) => {
        if (!err) {
          fs.unlink(path.join(__dirname, '..', results[0].mp3), () => {});
          videoPath = newVideo;
        }
        done();
      });
    }

    if (tasks === 0) done();
  });
};

// ✅ Delete movie
exports.deleteMovie = (req, res) => {
  const { id } = req.params;
  db.query('SELECT image, mp3 FROM movies WHERE id=?', [id], (err, results) => {
    if (err || results.length === 0) return res.status(404).send('Movie not found');

    fs.unlink(path.join(__dirname, '..', results[0].image), () => {});
    fs.unlink(path.join(__dirname, '..', results[0].mp3), () => {});

    db.query('DELETE FROM movies WHERE id=?', [id], (err) => {
      if (err) return res.status(500).send(err);
      res.send('🗑 Movie deleted successfully');
    });
  });
};

// ✅ Increment views
exports.incrementViews = (req, res) => {
  db.query('UPDATE movies SET views = views + 1 WHERE id=?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ message: 'Failed to increment views' });
    res.sendStatus(200);
  });
};

/* ================================
   📊 Statistics for Manager
================================ */
exports.getStats = (req, res) => {
  const stats = {};
  const topRatedThreshold = 10;

  db.query('SELECT COUNT(*) AS totalMovies FROM movies', (err, rows) => {
    if (err) return res.status(500).send(err);
    stats.totalMovies = rows[0].totalMovies;

    db.query('SELECT COUNT(*) AS totalFavorites FROM favorites', (err, rows2) => {
      if (err) return res.status(500).send(err);
      stats.totalFavorites = rows2[0].totalFavorites;

      db.query('SELECT COUNT(*) AS topRated FROM movies WHERE views>?', [topRatedThreshold], (err, rows3) => {
        if (err) return res.status(500).send(err);
        stats.topRated = rows3[0].topRated;
        stats.topRatedThreshold = topRatedThreshold;

        db.query(`
          SELECT c.name, COUNT(m.id) AS count
          FROM movies m
          JOIN categories c ON m.category_id=c.id
          GROUP BY c.name
        `, (err, rows4) => {
          if (err) return res.status(500).send(err);
          stats.byCategory = rows4;
          res.json(stats);
        });
      });
    });
  });
};

/* ================================
   ❤️ Favorites (Manager)
================================ */
// ✅ Get users who favorited a movie
exports.getFavoriteUsers = (req, res) => {
  const { movieId } = req.params;
  db.query(
    `SELECT u.id, u.email 
     FROM favorites f
     JOIN users u ON f.user_id = u.id
     WHERE f.movie_id=?`,
    [movieId],
    (err, results) => {
      if (err) return res.status(500).send(err);
      res.json(results);
    }
  );
};
