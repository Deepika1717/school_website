const db = require('../config/db');

const getAnnouncements = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM announcements ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getGallery = async (req, res) => {
  try {
    const { type, category } = req.query;
    let query = 'SELECT * FROM gallery';
    const params = [];
    const conditions = [];
    if (type) { conditions.push('type = ?'); params.push(type); }
    if (category) { conditions.push('category = ?'); params.push(category); }
    if (conditions.length) query += ' WHERE ' + conditions.join(' AND ');
    query += ' ORDER BY created_at DESC';
    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const submitAdmission = async (req, res) => {
  try {
    const { student_name, parent_name, email, phone, class_applied } = req.body;
    if (!student_name || !email) {
      return res.status(400).json({ message: 'Student name and email are required' });
    }
    await db.query(
      'INSERT INTO admissions (student_name, parent_name, email, phone, class_applied) VALUES (?, ?, ?, ?, ?)',
      [student_name, parent_name, email, phone, class_applied]
    );
    res.status(201).json({ message: 'Admission application submitted successfully!' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const submitContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    await db.query(
      'INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)',
      [name, email, message]
    );
    res.status(201).json({ message: 'Message sent! We will get back to you soon.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getTimetable = async (req, res) => {
  try {
    const { class: cls, section } = req.query;
    let query = 'SELECT * FROM timetable';
    const params = [];
    const conditions = [];
    if (cls) { conditions.push('class = ?'); params.push(cls); }
    if (section) { conditions.push('section = ?'); params.push(section); }
    if (conditions.length) query += ' WHERE ' + conditions.join(' AND ');
    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getMaterials = async (req, res) => {
  try {
    const { subject } = req.query;
    let query = `SELECT m.*, u.name AS teacher_name FROM materials m
      LEFT JOIN users u ON m.uploaded_by = u.id`;
    const params = [];
    if (subject) { query += ' WHERE m.subject = ?'; params.push(subject); }
    query += ' ORDER BY m.created_at DESC';
    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getAnnouncements, getGallery, submitAdmission, submitContact, getTimetable, getMaterials };
