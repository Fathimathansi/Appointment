const express = require('express');
const router = express.Router();
const appointmentController = require('./appointmentController');

// API Routes
router.post('/createAppointment', appointmentController.createAppointment);
router.get('/getappointments', appointmentController.getAppointments);
router.get('/appointments/:id', appointmentController.getAppointmentById);
router.put('/updateappointments/:id', appointmentController.updateAppointment);
router.delete('/deleteappointments/:id', appointmentController.deleteAppointment);

module.exports = router;
