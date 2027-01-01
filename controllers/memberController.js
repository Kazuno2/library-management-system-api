const mongoose = require("mongoose");
const Member = require("../models/Member");

const ALLOWED_FIELDS = ["name", "email", "phone"];

// CREATE a new member
const createMember = async (req, res) => {
    try {
        if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
            return res.status(400).json({
                success: false,
                message: "Request body must be a JSON object"
            });
        }

        const providedFields = Object.keys(req.body);
        const invalidFields = providedFields.filter(
            (field) => !ALLOWED_FIELDS.includes(field)
        );

        if (invalidFields.length > 0) {
            return res.status(400).json({
                success: false,
                message: `Invalid fields: ${invalidFields.join(", ")}`
            });
        }

        const { name, email, phone } = req.body;

        const member = await Member.create({
            name,
            email,
            phone
        });

        res.status(201).json({
            success: true,
            message: "Member created successfully",
            data: member
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "A member with this email already exists"
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        res.status(500).json({
            success: false,
            message: "Failed to create member"
        });
    }
};

// READ all members
const getAllMembers = async (req, res) => {
    try {
        const members = await Member.find();

        res.status(200).json({
            success: true,
            count: members.length,
            data: members
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve members"
        });
    }
};

// READ one member by ID
const getMemberById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid member ID"
            });
        }

        const member = await Member.findById(id);

        if (!member) {
            return res.status(404).json({
                success: false,
                message: "Member not found"
            });
        }

        res.status(200).json({
            success: true,
            data: member
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve member"
        });
    }
};

// UPDATE a member
const updateMember = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid member ID"
            });
        }

        if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
            return res.status(400).json({
                success: false,
                message: "Request body must be a JSON object"
            });
        }

        const providedFields = Object.keys(req.body);
        const invalidFields = providedFields.filter(
            (field) => !ALLOWED_FIELDS.includes(field)
        );

        if (invalidFields.length > 0) {
            return res.status(400).json({
                success: false,
                message: `Invalid fields: ${invalidFields.join(", ")}`
            });
        }

        if (providedFields.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide at least one field to update"
            });
        }

        const member = await Member.findById(id);

        if (!member) {
            return res.status(404).json({
                success: false,
                message: "Member not found"
            });
        }

        ALLOWED_FIELDS.forEach((field) => {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                member[field] = req.body[field];
            }
        });

        await member.save();

        res.status(200).json({
            success: true,
            message: "Member updated successfully",
            data: member
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "A member with this email already exists"
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        res.status(500).json({
            success: false,
            message: "Failed to update member"
        });
    }
};

// DELETE a member
const deleteMember = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid member ID"
            });
        }

        const member = await Member.findByIdAndDelete(id);

        if (!member) {
            return res.status(404).json({
                success: false,
                message: "Member not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Member deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete member"
        });
    }
};

// Export all controller functions
module.exports = {
    createMember,
    getAllMembers,
    getMemberById,
    updateMember,
    deleteMember
};
