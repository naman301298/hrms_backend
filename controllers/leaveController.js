const pool = require("../config/db");

const applyLeave = async (req, res) => {
  try {
    const { employee_id, leave_type, start_date, end_date, reason } = req.body;

    if (!employee_id || !leave_type || !start_date || !end_date) {
      return res.status(400).json({
        success: false,
        message: "employee_id, leave_type, start_date and end_date are required",
      });
    }

    const result = await pool.query(
      `INSERT INTO leave_requests 
       (employee_id, leave_type, start_date, end_date, reason)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [employee_id, leave_type, start_date, end_date, reason || null]
    );

    return res.status(201).json({
      success: true,
      message: "Leave request submitted successfully",
      leave: result.rows[0],
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to apply leave",
      error: error.message,
    });
  }
};

const getLeaves = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        l.id,
        l.employee_id,
        u.full_name,
        e.employee_code,
        l.leave_type,
        l.start_date,
        l.end_date,
        l.reason,
        l.status,
        l.created_at
       FROM leave_requests l
       LEFT JOIN employees e ON l.employee_id = e.id
       LEFT JOIN users u ON e.user_id = u.id
       ORDER BY l.id DESC`
    );

    return res.status(200).json({
      success: true,
      count: result.rows.length,
      leaves: result.rows,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to get leaves",
      error: error.message,
    });
  }
};

const getEmployeeLeaves = async (req, res) => {
  try {
    const { employeeId } = req.params;

    const result = await pool.query(
      `SELECT * FROM leave_requests
       WHERE employee_id = $1
       ORDER BY id DESC`,
      [employeeId]
    );

    return res.status(200).json({
      success: true,
      count: result.rows.length,
      leaves: result.rows,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to get employee leaves",
      error: error.message,
    });
  }
};

const updateLeaveStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "status is required",
      });
    }

    const allowed = ["Pending", "Approved", "Rejected"];

    if (!allowed.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "status must be Pending, Approved or Rejected",
      });
    }

    const result = await pool.query(
      `UPDATE leave_requests
       SET status = $1
       WHERE id = $2
       RETURNING *`,
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Leave request not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Leave status updated successfully",
      leave: result.rows[0],
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update leave status",
      error: error.message,
    });
  }
};

module.exports = {
  applyLeave,
  getLeaves,
  getEmployeeLeaves,
  updateLeaveStatus,
};