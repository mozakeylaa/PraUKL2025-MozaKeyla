const db = require('../config/db');

// Tambah presensi
exports.addAttendance = (req, res) => {
  const { user_id, status } = req.body;
  const date = new Date();

  db.query('INSERT INTO attendance (user_id, date, status) VALUES (?, ?, ?)',
    [user_id, date, status],
    (err) => {
      if (err) throw err;
      res.json({ message: '✅ Attendance recorded!' });
    });
};

// Riwayat presensi
exports.getHistory = (req, res) => {
  const { user_id } = req.params;
  db.query('SELECT * FROM attendance WHERE user_id = ?', [user_id], (err, results) => {
    if (err) throw err;
    res.json(results);
  });
};

// Rekap bulanan
exports.getSummary = (req, res) => {
  const { user_id } = req.params;
  db.query(`
    SELECT 
      MONTH(date) AS month,
      COUNT(*) AS total,
      SUM(status='hadir') AS hadir
    FROM attendance
    WHERE user_id = ?
    GROUP BY MONTH(date)
  `, [user_id], (err, results) => {
    if (err) throw err;
    res.json(results);
  });
};

// Analisis kehadiran
exports.analyze = (req, res) => {
  const { startDate, endDate } = req.body;

  db.query(`
    SELECT user_id,
           COUNT(*) AS total,
           SUM(status='hadir') AS hadir
    FROM attendance
    WHERE date BETWEEN ? AND ?
    GROUP BY user_id
  `, [startDate, endDate], (err, results) => {
    if (err) throw err;
    res.json(results);
  });
};