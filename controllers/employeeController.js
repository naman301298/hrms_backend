const pool = require("../config/db");

const getAllEmployees = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        e.id,
        e.user_id,
        u.full_name,
        u.email,
        u.role,
        e.department_id,
        d.department_name,
        e.employee_code,
        e.designation,
        e.salary,
        e.joining_date,
        e.phone,
        e.address,
        e.created_at
      FROM employees e
      LEFT JOIN users u ON e.user_id = u.id
      LEFT JOIN departments d ON e.department_id = d.id
      ORDER BY e.id DESC`
    );

    return res.status(200).json({
      success: true,
      count: result.rows.length,
      employees: result.rows,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to get employees",
      error: error.message,
    });
  }
};

const getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT 
        e.id,
        e.user_id,
        u.full_name,
        u.email,
        u.role,
        e.department_id,
        d.department_name,
        e.employee_code,
        e.designation,
        e.salary,
        e.joining_date,
        e.phone,
        e.address,
        e.created_at
      FROM employees e
      LEFT JOIN users u ON e.user_id = u.id
      LEFT JOIN departments d ON e.department_id = d.id
      WHERE e.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    return res.status(200).json({
      success: true,
      employee: result.rows[0],
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to get employee",
      error: error.message,
    });
  }
};

const addEmployee = async (req, res) => {
  try {
    const {
      user_id,
      department_id,
      employee_code,
      designation,
      salary,
      joining_date,
      phone,
      address,
    } = req.body;

    if (!user_id || !employee_code) {
      return res.status(400).json({
        success: false,
        message: "user_id and employee_code are required",
      });
    }

    const result = await pool.query(
      `INSERT INTO employees 
       (user_id, department_id, employee_code, designation, salary, joining_date, phone, address)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [
        user_id,
        department_id || null,
        employee_code,
        designation || null,
        salary || 0,
        joining_date || null,
        phone || null,
        address || null,
      ]
    );

    return res.status(201).json({
      success: true,
      message: "Employee added successfully",
      employee: result.rows[0],
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to add employee",
      error: error.message,
    });
  }
};

const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      department_id,
      employee_code,
      designation,
      salary,
      joining_date,
      phone,
      address,
    } = req.body;

    const result = await pool.query(
      `UPDATE employees
       SET 
        department_id = COALESCE($1, department_id),
        employee_code = COALESCE($2, employee_code),
        designation = COALESCE($3, designation),
        salary = COALESCE($4, salary),
        joining_date = COALESCE($5, joining_date),
        phone = COALESCE($6, phone),
        address = COALESCE($7, address)
       WHERE id = $8
       RETURNING *`,
      [
        department_id,
        employee_code,
        designation,
        salary,
        joining_date,
        phone,
        address,
        id,
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Employee updated successfully",
      employee: result.rows[0],
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update employee",
      error: error.message,
    });
  }
};

const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM employees WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Employee deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete employee",
      error: error.message,
    });
  }
};

module.exports = {
  getAllEmployees,
  getEmployeeById,
  addEmployee,
  updateEmployee,
  deleteEmployee,
};