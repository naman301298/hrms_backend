const pool = require("../config/db");

const generatePayroll = async (req, res) => {
  try {
    const { employee_id, month, bonus, deductions } = req.body;

    if (!employee_id || !month) {
      return res.status(400).json({
        success: false,
        message: "employee_id and month are required",
      });
    }

    const employeeResult = await pool.query(
      "SELECT id, salary FROM employees WHERE id = $1",
      [employee_id]
    );

    if (employeeResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    const basicSalary = Number(employeeResult.rows[0].salary || 0);
    const bonusAmount = Number(bonus || 0);
    const deductionAmount = Number(deductions || 0);
    const netSalary = basicSalary + bonusAmount - deductionAmount;

    const result = await pool.query(
      `INSERT INTO payrolls 
       (employee_id, month, basic_salary, bonus, deductions, net_salary)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (employee_id, month)
       DO UPDATE SET
        basic_salary = EXCLUDED.basic_salary,
        bonus = EXCLUDED.bonus,
        deductions = EXCLUDED.deductions,
        net_salary = EXCLUDED.net_salary,
        generated_at = CURRENT_TIMESTAMP
       RETURNING *`,
      [employee_id, month, basicSalary, bonusAmount, deductionAmount, netSalary]
    );

    return res.status(201).json({
      success: true,
      message: "Payroll generated successfully",
      payroll: result.rows[0],
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to generate payroll",
      error: error.message,
    });
  }
};

const getPayrolls = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        p.id,
        p.employee_id,
        u.full_name,
        e.employee_code,
        p.month,
        p.basic_salary,
        p.bonus,
        p.deductions,
        p.net_salary,
        p.generated_at
       FROM payrolls p
       LEFT JOIN employees e ON p.employee_id = e.id
       LEFT JOIN users u ON e.user_id = u.id
       ORDER BY p.id DESC`
    );

    return res.status(200).json({
      success: true,
      count: result.rows.length,
      payrolls: result.rows,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to get payrolls",
      error: error.message,
    });
  }
};

const getEmployeePayrolls = async (req, res) => {
  try {
    const { employeeId } = req.params;

    const result = await pool.query(
      `SELECT * FROM payrolls
       WHERE employee_id = $1
       ORDER BY id DESC`,
      [employeeId]
    );

    return res.status(200).json({
      success: true,
      count: result.rows.length,
      payrolls: result.rows,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to get employee payrolls",
      error: error.message,
    });
  }
};

const getPayslip = async (req, res) => {
  try {
    const { payrollId } = req.params;

    const result = await pool.query(
      `SELECT 
        p.id AS payroll_id,
        p.month,
        p.basic_salary,
        p.bonus,
        p.deductions,
        p.net_salary,
        p.generated_at,
        e.id AS employee_id,
        e.employee_code,
        e.designation,
        e.joining_date,
        u.full_name,
        u.email,
        d.department_name
       FROM payrolls p
       LEFT JOIN employees e ON p.employee_id = e.id
       LEFT JOIN users u ON e.user_id = u.id
       LEFT JOIN departments d ON e.department_id = d.id
       WHERE p.id = $1`,
      [payrollId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Payslip not found",
      });
    }

    return res.status(200).json({
      success: true,
      payslip: result.rows[0],
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to get payslip",
      error: error.message,
    });
  }
};

module.exports = {
  generatePayroll,
  getPayrolls,
  getEmployeePayrolls,
  getPayslip,
};