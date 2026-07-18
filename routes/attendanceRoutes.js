const express = require("express");
const {
  checkIn,
  checkOut,
  getAttendance,
  getEmployeeAttendance,
} = require("../controllers/attendanceController");
const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Attendance
 *   description: Employee attendance APIs
 */

/**
 * @swagger
 * /api/attendance/check-in:
 *   post:
 *     summary: Employee daily check-in
 *     tags: [Attendance]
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
 *             properties:
 *               employee_id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       200:
 *         description: Check-in successful
 */
router.post("/check-in", protect, checkIn);

/**
 * @swagger
 * /api/attendance/check-out:
 *   post:
 *     summary: Employee daily check-out
 *     tags: [Attendance]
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
 *             properties:
 *               employee_id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       200:
 *         description: Check-out successful
 */
router.post("/check-out", protect, checkOut);

/**
 * @swagger
 * /api/attendance:
 *   get:
 *     summary: Get all attendance records
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Attendance fetched successfully
 */
router.get("/", protect, allowRoles("admin", "hr"), getAttendance);

/**
 * @swagger
 * /api/attendance/employee/{employeeId}:
 *   get:
 *     summary: Get attendance by employee id
 *     tags: [Attendance]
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
 *         description: Employee attendance fetched successfully
 */
router.get("/employee/:employeeId", protect, getEmployeeAttendance);

module.exports = router;