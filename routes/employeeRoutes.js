const express = require("express");
const {
  getAllEmployees,
  getEmployeeById,
  addEmployee,
  updateEmployee,
  deleteEmployee,
} = require("../controllers/employeeController");
const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Employees
 *   description: Employee management APIs
 */

/**
 * @swagger
 * /api/employees:
 *   get:
 *     summary: Get all employees
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Employees fetched successfully
 */
router.get("/", protect, getAllEmployees);

/**
 * @swagger
 * /api/employees/{id}:
 *   get:
 *     summary: Get employee by id
 *     tags: [Employees]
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
 *         description: Employee fetched successfully
 */
router.get("/:id", protect, getEmployeeById);

/**
 * @swagger
 * /api/employees:
 *   post:
 *     summary: Add employee
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_id
 *               - employee_code
 *             properties:
 *               user_id:
 *                 type: integer
 *                 example: 2
 *               department_id:
 *                 type: integer
 *                 example: 1
 *               employee_code:
 *                 type: string
 *                 example: EMP001
 *               designation:
 *                 type: string
 *                 example: Frontend Developer
 *               salary:
 *                 type: number
 *                 example: 40000
 *               joining_date:
 *                 type: string
 *                 format: date
 *                 example: 2026-01-10
 *               phone:
 *                 type: string
 *                 example: "9876543210"
 *               address:
 *                 type: string
 *                 example: Delhi, India
 *     responses:
 *       201:
 *         description: Employee added successfully
 */
router.post("/", protect, allowRoles("admin", "hr"), addEmployee);

/**
 * @swagger
 * /api/employees/{id}:
 *   put:
 *     summary: Update employee
 *     tags: [Employees]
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
 *             properties:
 *               department_id:
 *                 type: integer
 *                 example: 1
 *               employee_code:
 *                 type: string
 *                 example: EMP001
 *               designation:
 *                 type: string
 *                 example: Senior Developer
 *               salary:
 *                 type: number
 *                 example: 55000
 *               joining_date:
 *                 type: string
 *                 format: date
 *                 example: 2026-01-10
 *               phone:
 *                 type: string
 *                 example: "9999999999"
 *               address:
 *                 type: string
 *                 example: Mumbai, India
 *     responses:
 *       200:
 *         description: Employee updated successfully
 */
router.put("/:id", protect, allowRoles("admin", "hr"), updateEmployee);

/**
 * @swagger
 * /api/employees/{id}:
 *   delete:
 *     summary: Delete employee
 *     tags: [Employees]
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
 *         description: Employee deleted successfully
 */
router.delete("/:id", protect, allowRoles("admin"), deleteEmployee);

module.exports = router;