const pool = require("../config/db");

const addDepartment = async (req, res) => {
  try {
    const { department_name, description } = req.body;

    if (!department_name) {
      return res.status(400).json({
        success: false,
        message: "department_name is required",
      });
    }

    const result = await pool.query(
      `INSERT INTO departments (department_name, description)
       VALUES ($1, $2)
       RETURNING *`,
      [department_name, description || null]
    );

    return res.status(201).json({
      success: true,
      message: "Department added successfully",
      department: result.rows[0],
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to add department",
      error: error.message,
    });
  }
};

const getDepartments = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        d.id,
        d.department_name,
        d.description,
        d.created_at,
        COUNT(e.id) AS total_employees
       FROM departments d
       LEFT JOIN employees e ON d.id = e.department_id
       GROUP BY d.id
       ORDER BY d.id DESC`
    );

    return res.status(200).json({
      success: true,
      count: result.rows.length,
      departments: result.rows,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to get departments",
      error: error.message,
    });
  }
};

const getDepartmentById = async (req, res) => {
  try {
    const { id } = req.params;

    const departmentResult = await pool.query(
      "SELECT * FROM departments WHERE id = $1",
      [id]
    );

    if (departmentResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Department not found",
      });
    }

    const employeesResult = await pool.query(
      `SELECT 
        e.id,
        e.employee_code,
        e.designation,
        e.salary,
        u.full_name,
        u.email
       FROM employees e
       LEFT JOIN users u ON e.user_id = u.id
       WHERE e.department_id = $1
       ORDER BY e.id DESC`,
      [id]
    );

    return res.status(200).json({
      success: true,
      department: departmentResult.rows[0],
      employees: employeesResult.rows,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to get department",
      error: error.message,
    });
  }
};

const enrollEmployeeInDepartment = async (req, res) => {
  try {
    const { employee_id, department_id } = req.body;

    if (!employee_id || !department_id) {
      return res.status(400).json({
        success: false,
        message: "employee_id and department_id are required",
      });
    }

    const result = await pool.query(
      `UPDATE employees
       SET department_id = $1
       WHERE id = $2
       RETURNING *`,
      [department_id, employee_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Employee enrolled in department successfully",
      employee: result.rows[0],
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to enroll employee",
      error: error.message,
    });
  }
};

module.exports = {
  addDepartment,
  getDepartments,
  getDepartmentById,
  enrollEmployeeInDepartment,
};