const express = require("express");
const {
  addDepartment,
  getDepartments,
  getDepartmentById,
  enrollEmployeeInDepartment,
} = require("../controllers/departmentController");
const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Departments
 *   description: Department management APIs
 */

/**
 * @swagger
 * /api/departments:
 *   get:
 *     summary: Get all departments
 *     tags: [Departments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Departments fetched successfully
 */
router.get("/", protect, getDepartments);

/**
 * @swagger
 * /api/departments/{id}:
 *   get:
 *     summary: Get department by id
 *     tags: [Departments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Department fetched successfully
 */
router.get("/:id", protect, getDepartmentById);

/**
 * @swagger
 * /api/departments:
 *   post:
 *     summary: Add department
 *     tags: [Departments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - department_name
 *             properties:
 *               department_name:
 *                 type: string
 *                 example: Engineering
 *               description:
 *                 type: string
 *                 example: Software development department
 *     responses:
 *       201:
 *         description: Department added successfully
 */
router.post("/", protect, allowRoles("admin", "hr"), addDepartment);

/**
 * @swagger
 * /api/departments/enroll:
 *   post:
 *     summary: Enroll employee in department
 *     tags: [Departments]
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
 *               - department_id
 *             properties:
 *               employee_id:
 *                 type: integer
 *                 example: 1
 *               department_id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       200:
 *         description: Employee enrolled successfully
 */
router.post(
  "/enroll",
  protect,
  allowRoles("admin", "hr"),
  enrollEmployeeInDepartment
);

module.exports = router;