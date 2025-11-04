const db = require('../config/db');

exports.getUserById = (req, res) => {
  const id = req.params.id;
  db.query('SELECT id, username, role FROM users WHERE id = ?', [id], (err, results) => {
    if (err) throw err;
    res.json(results[0]);
  });
};

exports.updateUser = (req, res) => {
  const id = req.params.id;
  const { username, role } = req.body;

  db.query('UPDATE users SET username=?, role=? WHERE id=?',
    [username, role, id],
    (err) => {
      if (err) throw err;
      res.json({ message: '✅ User updated successfully!' });
    });
};