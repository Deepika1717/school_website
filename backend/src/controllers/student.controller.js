const db = require('../config/db');

const getProfile = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT s.*, u.name, u.email, p.name AS parent_name, p.phone AS parent_phone
      FROM students s
      LEFT JOIN users u ON s.user_id = u.id
      LEFT JOIN parents p ON s.parent_id = p.id
      WHERE s.user_id = ?
    `, [req.user.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Student profile not found' });
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const getAttendance = async (req, res) => {
  try {
    const [student] = await db.query('SELECT id FROM students WHERE user_id = ?', [req.user.id]);
    if (student.length === 0) return res.status(404).json({ message: 'Student not found' });
    const [rows] = await db.query(
      'SELECT * FROM attendance WHERE student_id = ? ORDER BY date DESC',
      [student[0].id]
    );
    res.json(rows);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const getResults = async (req, res) => {
  try {
    const [student] = await db.query('SELECT id FROM students WHERE user_id = ?', [req.user.id]);
    if (student.length === 0) return res.status(404).json({ message: 'Student not found' });
    const [rows] = await db.query(
      'SELECT * FROM results WHERE student_id = ?', [student[0].id]
    );
    res.json(rows);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const getTimetable = async (req, res) => {
  try {
    const [student] = await db.query(
      'SELECT class, section FROM students WHERE user_id = ?', [req.user.id]
    );
    if (student.length === 0) return res.status(404).json({ message: 'Student not found' });
    const [rows] = await db.query(
      'SELECT * FROM timetable WHERE class = ? AND section = ?',
      [student[0].class, student[0].section]
    );
    res.json(rows);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

module.exports = { getProfile, getAttendance, getResults, getTimetable };
