const express = require("express");
const router = express.Router();

const {
    createMember,
    getAllMembers,
    getMemberById,
    updateMember,
    deleteMember
} = require("../controllers/memberController");

// POST /api/members - Create a member
router.post("/", createMember);

// GET /api/members - Get all members
router.get("/", getAllMembers);

// GET /api/members/:id - Get one member
router.get("/:id", getMemberById);

// PUT /api/members/:id - Update a member
router.put("/:id", updateMember);

// DELETE /api/members/:id - Delete a member
router.delete("/:id", deleteMember);

module.exports = router;
