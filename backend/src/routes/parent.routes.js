const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');
const ctrl = require('../controllers/parent.controller');

router.use(verifyToken, requireRole('PARENT'));

router.get('/students', ctrl.getStudentDetails);
router.get('/students/:student_id/attendance', ctrl.getStudentAttendance);
router.get('/students/:student_id/results', ctrl.getStudentResults);

module.exports = router;
