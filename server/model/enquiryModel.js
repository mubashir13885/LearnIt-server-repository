const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
        trim: true,
        minlength: [3, 'Name must be at least 3 characters'],
        maxlength: [50, 'Name cannot exceed 50 characters']
    },
    phoneNumber: {
        type: String, // Stored as string to handle leading zeros or formatting
        required: [true, 'Phone number is required'],
        trim: true,
        // Optional regex for basic phone validation
        match: [/^[0-9]{10}$/, 'Please provide a valid 10-digit phone number']
    },
language: {
    type: String,
    required: [true, 'Please select a preferred language'],
    enum: {
        values: ['English', 'Hindi', 'Malayalam'],
        message: '{VALUE} is not a supported language'
    }
},
    course: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['Pending', 'Contacted', 'Closed'],
        default: 'Pending'
    }
}, { timestamps: true });


const EnquiryModel = mongoose.model('Enquiry', enquirySchema);

module.exports = EnquiryModel;