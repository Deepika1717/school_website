const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');
const ctrl = require('../controllers/student.controller');

router.use(verifyToken, requireRole('STUDENT'));

router.get('/profile', ctrl.getProfile);
router.get('/attendance', ctrl.getAttendance);
router.get('/results', ctrl.getResults);
router.get('/timetable', ctrl.getTimetable);

module.exports = router;
