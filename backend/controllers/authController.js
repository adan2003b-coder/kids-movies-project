require('dotenv').config();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
const nodemailer = require('nodemailer');

const loginAttempts = {}; // key: email, value: { count, lastAttempt }

// ✅ Signup
exports.signup = async (req, res) => {
  const { name, email, password } = req.body;

  let role = email === 'Kidsmovies144@gmail.com' ? 'manager' : 'user';

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const query = 'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)';

    db.query(query, [name, email, hashedPassword, role], (err, result) => {
      if (err) {
        console.error('Signup error:', err);
        return res.status(500).json('Error signing up');
      }

      // Send welcome email
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });

      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: '🎉 ברוך הבא ל-KID MOVIES!',
        html: `
          <h2>שלום ${name}!</h2>
          <p>החשבון שלך נוצר בהצלחה בפלטפורמת KID MOVIES. מאחלים לך צפייה מהנה בסרטים! 🍿🎬</p>
        `
      };

      transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
          console.error('Email send error:', error);
          return res.status(201).json({ message: 'Signup successful, but failed to send welcome email' });
        } else {
          console.log('Email sent: ' + info.response);
          return res.status(201).json({ message: 'Signup successful and welcome email sent' });
        }
      });
    });
  } catch (error) {
    console.error('Hashing error:', error);
    res.status(500).json('Something went wrong');
  }
};

// ✅ Login
exports.login = (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, results) => {
    if (err) {
      console.error("Login DB error:", err);
      return res.status(500).send("Database error");
    }

    if (results.length === 0) {
      return res.status(404).send("❌ Email not found");
    }

    const user = results[0];

    // ✅ Check attempts
    if (loginAttempts[email]?.count >= 3) {
      return res.status(403).send("❌ Too many wrong attempts. Please reset your password.");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      loginAttempts[email] = {
        count: (loginAttempts[email]?.count || 0) + 1,
        lastAttempt: Date.now(),
      };
      return res.status(401).send("❌ Wrong password");
    }

    // ✅ Reset attempts
    delete loginAttempts[email];

    const token = jwt.sign(
      { email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ token, role: user.role, name: user.name, email: user.email });
  });
};

exports.resetPassword = async (req, res) => {
  const { email, newPassword } = req.body;

  try {
    const hashed = await bcrypt.hash(newPassword, 10);

    db.query('UPDATE users SET password = ? WHERE email = ?', [hashed, email], (err, result) => {
      if (err) return res.status(500).send('Database error');
      if (result.affectedRows === 0) return res.status(404).send('User not found');

      // ✅ حذف المحاولات الفاشلة القديمة من الذاكرة المؤقتة
      if (loginAttempts[email]) {
        delete loginAttempts[email];
      }

      res.send({ message: 'Password updated successfully' });
    });
  } catch (error) {
    console.error('Hashing error:', error);
    res.status(500).send('Server error');
  }
};


// ✅ Verify email exists
exports.verifyEmail = (req, res) => {
  const { email } = req.body;
  db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
    if (err) return res.status(500).send(err);
    if (results.length === 0) return res.status(404).send('Email not found');
    res.send('Email is valid');
  });
};
