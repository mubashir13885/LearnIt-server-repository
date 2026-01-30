const EnquiryModel = require("../model/enquiryModel");

// 1. CREATE: Handle new form submissions
const createEnquiry = async (req, res) => {
    try {
        const { fullName, phoneNumber, language, course } = req.body;

        const newEnquiry = new EnquiryModel({
            fullName,
            phoneNumber,
            language,
            course
        });

        const savedEnquiry = await newEnquiry.save();
        
        res.status(201).json({
            success: true,
            message: "Your request has been saved and our executives will be contacting you within 24 hours",
            data: savedEnquiry
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// 2. READ: Get all enquiries (Useful for Admin Dashboard)
const getAllEnquiries = async (req, res) => {
    try {
        const enquiries = await EnquiryModel.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            count: enquiries.length,
            data: enquiries
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 3. UPDATE: Change status (e.g., Pending -> Contacted)
const updateEnquiryStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        // Check if status is one of the allowed enum values
        const allowedStatus = ['Pending', 'Contacted', 'Closed'];
        if (!allowedStatus.includes(status)) {
            return res.status(400).json({ success: false, message: "Invalid status value" });
        }

        const updatedEnquiry = await EnquiryModel.findByIdAndUpdate(
            id,
            { status },
            { new: true, runValidators: true }
        );

        if (!updatedEnquiry) {
            return res.status(404).json({ success: false, message: "Enquiry not found" });
        }

        res.status(200).json({
            success: true,
            message: `Status updated to ${status}`,
            data: updatedEnquiry
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// 4. DELETE: Remove an enquiry
const deleteEnquiry = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedEnquiry = await EnquiryModel.findByIdAndDelete(id);

        if (!deletedEnquiry) {
            return res.status(404).json({ success: false, message: "Enquiry not found" });
        }

        res.status(200).json({
            success: true,
            message: "Enquiry deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    createEnquiry,
    getAllEnquiries,
    updateEnquiryStatus,
    deleteEnquiry
};