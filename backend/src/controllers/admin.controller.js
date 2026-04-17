const db = require('../config/db');

// ─── Users ──────────────────────────────────────────────
const getUsers = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC'
    );
    res.json(rows);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const deleteUser = async (req, res) => {
  try {
    await db.query('DELETE FROM users WHERE id = ?', [req.params.id]);
    res.json({ message: 'User deleted' });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

// ─── Students ───────────────────────────────────────────
const getStudents = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT s.*, u.name, u.email, p.name AS parent_name
      FROM students s
      LEFT JOIN users u ON s.user_id = u.id
      LEFT JOIN parents p ON s.parent_id = p.id
      ORDER BY s.id DESC
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const updateStudent = async (req, res) => {
  try {
    const { class: cls, section, phone, parent_id } = req.body;
    await db.query(
      'UPDATE students SET class = ?, section = ?, phone = ?, parent_id = ? WHERE id = ?',
      [cls, section, phone, parent_id || null, req.params.id]
    );
    res.json({ message: 'Student updated' });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

// ─── Teachers ───────────────────────────────────────────
const getTeachers = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT t.*, u.email FROM teachers t
      LEFT JOIN users u ON t.user_id = u.id
      ORDER BY t.id DESC
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const updateTeacher = async (req, res) => {
  try {
    const { name, subject, phone } = req.body;
    await db.query(
      'UPDATE teachers SET name = ?, subject = ?, phone = ? WHERE id = ?',
      [name, subject, phone, req.params.id]
    );
    res.json({ message: 'Teacher updated' });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

// ─── Parents ────────────────────────────────────────────
const getParents = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT p.*, u.email AS user_email FROM parents p
      LEFT JOIN users u ON p.user_id = u.id
      ORDER BY p.id DESC
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

// ─── Announcements ──────────────────────────────────────
const getAnnouncements = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM announcements ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const createAnnouncement = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title) return res.status(400).json({ message: 'Title is required' });
    const [result] = await db.query(
      'INSERT INTO announcements (title, content) VALUES (?, ?)', [title, content]
    );
    res.status(201).json({ id: result.insertId, message: 'Announcement created' });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const updateAnnouncement = async (req, res) => {
  try {
    const { title, content } = req.body;
    await db.query('UPDATE announcements SET title = ?, content = ? WHERE id = ?',
      [title, content, req.params.id]);
    res.json({ message: 'Announcement updated' });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const deleteAnnouncement = async (req, res) => {
  try {
    await db.query('DELETE FROM announcements WHERE id = ?', [req.params.id]);
    res.json({ message: 'Announcement deleted' });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

// ─── Gallery ────────────────────────────────────────────
const getGallery = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM gallery ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const createGalleryItem = async (req, res) => {
  try {
    const { title, type, category, image_url } = req.body;
    const url = req.file ? `/uploads/${req.file.filename}` : image_url;
    await db.query(
      'INSERT INTO gallery (title, type, category, image_url) VALUES (?, ?, ?, ?)',
      [title, type || 'ACADEMIC', category, url]
    );
    res.status(201).json({ message: 'Gallery item added' });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const deleteGalleryItem = async (req, res) => {
  try {
    await db.query('DELETE FROM gallery WHERE id = ?', [req.params.id]);
    res.json({ message: 'Gallery item deleted' });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

// ─── Admissions ─────────────────────────────────────────
const getAdmissions = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM admissions ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const updateAdmissionStatus = async (req, res) => {
  try {
    const { status } = req.body;
    await db.query('UPDATE admissions SET status = ? WHERE id = ?', [status, req.params.id]);
    res.json({ message: 'Admission status updated' });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

// ─── Contact Messages ───────────────────────────────────
const getContactMessages = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM contact_messages ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

// ─── Timetable ──────────────────────────────────────────
const getTimetable = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM timetable ORDER BY class, section');
    res.json(rows);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const createTimetableEntry = async (req, res) => {
  try {
    const { class: cls, section, subject, faculty, time } = req.body;
    await db.query(
      'INSERT INTO timetable (class, section, subject, faculty, time) VALUES (?, ?, ?, ?, ?)',
      [cls, section, subject, faculty, time]
    );
    res.status(201).json({ message: 'Timetable entry created' });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

const deleteTimetableEntry = async (req, res) => {
  try {
    await db.query('DELETE FROM timetable WHERE id = ?', [req.params.id]);
    res.json({ message: 'Timetable entry deleted' });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

module.exports = {
  getUsers, deleteUser,
  getStudents, updateStudent,
  getTeachers, updateTeacher,
  getParents,
  getAnnouncements, createAnnouncement, updateAnnouncement, deleteAnnouncement,
  getGallery, createGalleryItem, deleteGalleryItem,
  getAdmissions, updateAdmissionStatus,
  getContactMessages,
  getTimetable, createTimetableEntry, deleteTimetableEntry,
};
