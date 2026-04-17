const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/public.controller');

router.get('/announcements', ctrl.getAnnouncements);
router.get('/gallery', ctrl.getGallery);
router.get('/timetable', ctrl.getTimetable);
router.get('/materials', ctrl.getMaterials);
router.post('/admissions', ctrl.submitAdmission);
router.post('/contact', ctrl.submitContact);

module.exports = router;
