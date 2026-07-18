const express = require("express");
const {
  generatePayroll,
  getPayrolls,
  getEmployeePayrolls,
  getPayslip,
} = require("../controllers/payrollController");
const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Payrolls
 *   description: Payroll and payslip APIs
 */

/**
 * @swagger
 * /api/payrolls:
 *   post:
 *     summary: Generate payroll
 *     tags: [Payrolls]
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
 *               - month
 *             properties:
 *               employee_id:
 *                 type: integer
 *                 example: 1
 *               month:
 *                 type: string
 *                 example: January-2026
 *               bonus:
 *                 type: number
 *                 example: 5000
 *               deductions:
 *                 type: number
 *                 example: 2000
 *     responses:
 *       201:
 *         description: Payroll generated successfully
 */
router.post("/", protect, allowRoles("admin", "hr"), generatePayroll);

/**
 * @swagger
 * /api/payrolls:
 *   get:
 *     summary: Get all payrolls
 *     tags: [Payrolls]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Payrolls fetched successfully
 */
router.get("/", protect, allowRoles("admin", "hr"), getPayrolls);

/**
 * @swagger
 * /api/payrolls/employee/{employeeId}:
 *   get:
 *     summary: Get payrolls by employee id
 *     tags: [Payrolls]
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
 *         description: Employee payrolls fetched successfully
 */
router.get("/employee/:employeeId", protect, getEmployeePayrolls);

/**
 * @swagger
 * /api/payrolls/payslip/{payrollId}:
 *   get:
 *     summary: Get payslip by payroll id
 *     tags: [Payrolls]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: payrollId
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Payslip fetched successfully
 */
router.get("/payslip/:payrollId", protect, getPayslip);

module.exports = router;