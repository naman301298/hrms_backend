const express = require("express");
const {
  applyLeave,
  getLeaves,
  getEmployeeLeaves,
  updateLeaveStatus,
} = require("../controllers/leaveController");
const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Leaves
 *   description: Employee leave APIs
 */

/**
 * @swagger
 * /api/leaves:
 *   post:
 *     summary: Apply for leave
 *     tags: [Leaves]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - employee_id
 *               - leave_type
 *               - start_date
 *               - end_date
 *             properties:
 *               employee_id:
 *                 type: integer
 *                 example: 1
 *               leave_type:
 *                 type: string
 *                 example: Sick Leave
 *               start_date:
 *                 type: string
 *                 format: date
 *                 example: 2026-02-01
 *               end_date:
 *                 type: string
 *                 format: date
 *                 example: 2026-02-03
 *               reason:
 *                 type: string
 *                 example: Fever
 *     responses:
 *       201:
 *         description: Leave request submitted successfully
 */
router.post("/", protect, applyLeave);

/**
 * @swagger
 * /api/leaves:
 *   get:
 *     summary: Get all leave requests
 *     tags: [Leaves]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Leaves fetched successfully
 */
router.get("/", protect, allowRoles("admin", "hr"), getLeaves);

/**
 * @swagger
 * /api/leaves/employee/{employeeId}:
 *   get:
 *     summary: Get leaves by employee id
 *     tags: [Leaves]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: employeeId
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Employee leaves fetched successfully
 */
router.get("/employee/:employeeId", protect, getEmployeeLeaves);

/**
 * @swagger
 * /api/leaves/{id}/status:
 *   put:
 *     summary: Update leave status
 *     tags: [Leaves]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 example: Approved
 *                 enum: [Pending, Approved, Rejected]
 *     responses:
 *       200:
 *         description: Leave status updated successfully
 */
router.put("/:id/status", protect, allowRoles("admin", "hr"), updateLeaveStatus);

module.exports = router;