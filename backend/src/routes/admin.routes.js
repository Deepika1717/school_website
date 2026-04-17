const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');
const upload = require('../middleware/upload');
const ctrl = require('../controllers/admin.controller');

router.use(verifyToken, requireRole('ADMIN'));

// Users
router.get('/users', ctrl.getUsers);
router.delete('/users/:id', ctrl.deleteUser);

// Students
router.get('/students', ctrl.getStudents);
router.put('/students/:id', ctrl.updateStudent);

// Teachers
router.get('/teachers', ctrl.getTeachers);
router.put('/teachers/:id', ctrl.updateTeacher);

// Parents
router.get('/parents', ctrl.getParents);

// Announcements
router.get('/announcements', ctrl.getAnnouncements);
router.post('/announcements', ctrl.createAnnouncement);
router.put('/announcements/:id', ctrl.updateAnnouncement);
router.delete('/announcements/:id', ctrl.deleteAnnouncement);

// Gallery
router.get('/gallery', ctrl.getGallery);
router.post('/gallery', upload.single('image'), ctrl.createGalleryItem);
router.delete('/gallery/:id', ctrl.deleteGalleryItem);

// Admissions
router.get('/admissions', ctrl.getAdmissions);
router.put('/admissions/:id/status', ctrl.updateAdmissionStatus);

// Contact Messages
router.get('/contact-messages', ctrl.getContactMessages);

// Timetable
router.get('/timetable', ctrl.getTimetable);
router.post('/timetable', ctrl.createTimetableEntry);
router.delete('/timetable/:id', ctrl.deleteTimetableEntry);

module.exports = router;
