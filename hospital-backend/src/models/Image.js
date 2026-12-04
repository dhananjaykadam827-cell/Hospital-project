const mongoose = require('mongoose');

const imageSchema = new mongoose.Schema({
    name: String,
    contentType: String,
    data: Buffer
}, {
    timestamps: true
});

module.exports = mongoose.model('Image', imageSchema);
