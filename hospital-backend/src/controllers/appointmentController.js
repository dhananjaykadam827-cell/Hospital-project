const Appointment = require('../models/Appointment');

// @desc    Create new appointment
// @route   POST /api/v1/appointments
// @access  Public
exports.createAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.create(req.body);

        res.status(201).json({
            success: true,
            data: appointment,
            message: 'Appointment booked successfully!'
        });
    } catch (error) {
        console.error('Appointment creation error:', error);
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to create appointment'
        });
    }
};

// @desc    Get all appointments
// @route   GET /api/v1/appointments
// @access  Private/Admin
exports.getAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find().sort('-createdAt');

        res.status(200).json({
            success: true,
            count: appointments.length,
            data: appointments
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get single appointment
// @route   GET /api/v1/appointments/:id
// @access  Private/Admin
exports.getAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: 'Appointment not found'
            });
        }

        res.status(200).json({
            success: true,
            data: appointment
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Update appointment status
// @route   PUT /api/v1/appointments/:id
// @access  Private/Admin
exports.updateAppointmentStatus = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: 'Appointment not found'
            });
        }

        appointment.status = req.body.status;
        await appointment.save();

        res.status(200).json({
            success: true,
            data: appointment
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Delete appointment
// @route   DELETE /api/v1/appointments/:id
// @access  Private/Admin
exports.deleteAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: 'Appointment not found'
            });
        }

        await appointment.remove();

        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
}; 