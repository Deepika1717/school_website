const db = require('../config/db');

const getStudents = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT s.id, s.student_id, s.class, s.section, u.name, u.email
      FROM students s LEFT JOIN users u ON s.user_id = u.id
      ORDER BY s.class, s.section, u.name
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const uploadAttendance = async (req, res) => {
  try {
    const { attendance } = req.body;
    if (!Array.isArray(attendance) || attendance.length === 0) {
      return res.status(400).json({ message: 'Attendance data array is required' });
    }
    for (const a of attendance) {
      await db.query(
        `INSERT INTO attendance (student_id, date, status) VALUES (?, ?, ?)
         ON DUPLICATE KEY UPDATE status = VALUES(status)`,
        [a.student_id, a.date, a.status || 'PRESENT']
      );
    }
    res.json({ message: `Attendance uploaded for ${attendance.length} students` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const uploadResults = async (req, res) => {
  try {
    const { results } = req.body;
    if (!Array.isArray(results) || results.length === 0) {
      return res.status(400).json({ message: 'Results data array is required' });
    }
    for (const r of results) {
      await db.query(
        `INSERT INTO results (student_id, subject, marks) VALUES (?, ?, ?)
         ON DUPLICATE KEY UPDATE marks = VALUES(marks)`,
        [r.student_id, r.subject, r.marks]
      );
    }
    res.json({ message: `Results uploaded for ${results.length} entries` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const uploadMaterial = async (req, res) => {
  try {
    const { subject, title } = req.body;
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    if (!subject) return res.status(400).json({ message: 'Subject is required' });

    const file_url = `/uploads/${req.file.filename}`;
    await db.query(
      'INSERT INTO materials (subject, title, file_url, uploaded_by) VALUES (?, ?, ?, ?)',
      [subject, title || req.file.originalname, file_url, req.user.id]
    );
    res.status(201).json({ message: 'Material uploaded successfully', file_url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const getMyMaterials = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM materials WHERE uploaded_by = ? ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json(rows);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

module.exports = { getStudents, uploadAttendance, uploadResults, uploadMaterial, getMyMaterials };
