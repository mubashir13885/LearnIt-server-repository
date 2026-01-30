const express = require('express');
const enqrouter = express.Router();
const { createEnquiry, getAllEnquiries, updateEnquiryStatus, deleteEnquiry } = require('../controllers/enquiryController');

enqrouter.post('/register', createEnquiry);          // Public: From your website form
enqrouter.get('/all', getAllEnquiries);              // Admin: View all leads
enqrouter.put('/update/:id', updateEnquiryStatus);   // Admin: Update status
enqrouter.delete('/delete/:id', deleteEnquiry);      // Admin: Remove lead

module.exports = enqrouter;