const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REGISTER USER
exports.register = (req, res) => {
  const { username, password, role } = req.body;
  const hash = bcrypt.hashSync(password, 10);

  db.query('INSERT INTO users (username, password, role) VALUES (?, ?, ?)',
    [username, hash, role],
    (err, result) => {
      if (err) throw err;
      res.json({ message: '✅ User registered successfully!' });
    });
};

// LOGIN USER
exports.login = (req, res) => {
  const { username, password } = req.body;

  db.query('SELECT * FROM users WHERE username = ?', [username], (err, results) => {
    if (err) throw err;
    if (results.length === 0) return res.status(401).json({ message: '❌ User not found' });

    const user = results[0];
    const valid = bcrypt.compareSync(password, user.password);
    if (!valid) return res.status(401).json({ message: '❌ Wrong password' });

    const token = jwt.sign({ id: user.id, role: user.role }, 'SECRET_KEY', { expiresIn: '1d' });
    res.json({ message: '✅ Login success', token });
  });
};