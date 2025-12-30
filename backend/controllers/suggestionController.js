const db = require('../config/db');
const nodemailer = require('nodemailer');
require('dotenv').config();

exports.sendMovieRecommendations = async (req, res) => {
  try {
    // 1. Get all users who have favorites
    const [users] = await db.promise().query(`
      SELECT DISTINCT u.email, u.name 
      FROM users u
      JOIN favorites f ON u.email = f.email
    `);

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    // 2. Loop through users
    for (const user of users) {
      // Get the user's favorite movie categories
      const [favoriteCats] = await db.promise().query(`
        SELECT DISTINCT m.category_id 
        FROM movies m 
        JOIN favorites f ON m.id = f.movie_id 
        WHERE f.email = ?
      `, [user.email]);

      if (favoriteCats.length === 0) continue;

      const catIds = favoriteCats.map(c => c.category_id);

      // Get suggested movies from same categories
      const [suggestions] = await db.promise().query(`
        SELECT movie_name 
        FROM movies 
        WHERE category_id IN (?) 
        ORDER BY RAND() 
        LIMIT 3
      `, [catIds]);

      if (suggestions.length === 0) continue;

      const movieList = suggestions.map(m => `<li>${m.movie_name}</li>`).join("");

      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: user.email,
        subject: "🎥 סרטים שאולי תאהב!",
        html: `
          <h3>שלום ${user.name}!</h3>
          <p>מצאנו עבורך סרטים דומים לאלו שאתה אוהב:</p>
          <ul>${movieList}</ul>
          <p>צפייה נעימה! 🍿</p>
        `
      };

      await transporter.sendMail(mailOptions);
      console.log(`📬 Sent to ${user.email}`);
    }

    res.send('✅ Recommendations sent to all users!');
  } catch (err) {
    console.error("Failed to send recommendations:", err);
    res.status(500).send("❌ Server error");
  }
};
