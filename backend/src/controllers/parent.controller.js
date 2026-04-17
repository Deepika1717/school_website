const db = require('../config/db');

const getStudentDetails = async (req, res) => {
  try {
    const [parent] = await db.query('SELECT id FROM parents WHERE user_id = ?', [req.user.id]);
    if (parent.length === 0) return res.status(404).json({ message: 'Parent profile not found' });

    const [rows] = await db.query(`
      SELECT s.*, u.name, u.email
      FROM students s
      LEFT JOIN users u ON s.user_id = u.id
      WHERE s.parent_id = ?
    `, [parent[0].id]);
    res.json(rows);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const getStudentAttendance = async (req, res) => {
  try {
    const { student_id } = req.params;
    const [parent] = await db.query('SELECT id FROM parents WHERE user_id = ?', [req.user.id]);
    if (parent.length === 0) return res.status(404).json({ message: 'Parent not found' });

    const [student] = await db.query(
      'SELECT id FROM students WHERE id = ? AND parent_id = ?',
      [student_id, parent[0].id]
    );
    if (student.length === 0) return res.status(403).json({ message: 'Access denied' });

    const [rows] = await db.query(
      'SELECT * FROM attendance WHERE student_id = ? ORDER BY date DESC', [student_id]
    );
    res.json(rows);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const getStudentResults = async (req, res) => {
  try {
    const { student_id } = req.params;
    const [parent] = await db.query('SELECT id FROM parents WHERE user_id = ?', [req.user.id]);
    if (parent.length === 0) return res.status(404).json({ message: 'Parent not found' });

    const [student] = await db.query(
      'SELECT id FROM students WHERE id = ? AND parent_id = ?',
      [student_id, parent[0].id]
    );
    if (student.length === 0) return res.status(403).json({ message: 'Access denied' });

    const [rows] = await db.query(
      'SELECT * FROM results WHERE student_id = ?', [student_id]
    );
    res.json(rows);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

module.exports = { getStudentDetails, getStudentAttendance, getStudentResults };
