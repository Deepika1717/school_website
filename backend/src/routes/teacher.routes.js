const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');
const upload = require('../middleware/upload');
const ctrl = require('../controllers/teacher.controller');

router.use(verifyToken, requireRole('TEACHER', 'ADMIN'));

router.get('/students', ctrl.getStudents);
router.post('/attendance', ctrl.uploadAttendance);
router.post('/results', ctrl.uploadResults);
router.post('/materials', upload.single('file'), ctrl.uploadMaterial);
router.get('/materials', ctrl.getMyMaterials);

module.exports = router;
