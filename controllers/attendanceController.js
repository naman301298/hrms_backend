const pool = require("../config/db");

const checkIn = async (req, res) => {
  try {
    const { employee_id } = req.body;

    if (!employee_id) {
      return res.status(400).json({
        success: false,
        message: "employee_id is required",
      });
    }

    const result = await pool.query(
      `INSERT INTO attendance (employee_id, attendance_date, check_in)
       VALUES ($1, CURRENT_DATE, CURRENT_TIMESTAMP)
       ON CONFLICT (employee_id, attendance_date)
       DO UPDATE SET check_in = COALESCE(attendance.check_in, CURRENT_TIMESTAMP)
       RETURNING *`,
      [employee_id]
    );

    return res.status(200).json({
      success: true,
      message: "Check-in successful",
      attendance: result.rows[0],
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Check-in failed",
      error: error.message,
    });
  }
};

const checkOut = async (req, res) => {
  try {
    const { employee_id } = req.body;

    if (!employee_id) {
      return res.status(400).json({
        success: false,
        message: "employee_id is required",
      });
    }

    const existing = await pool.query(
      `SELECT * FROM attendance
       WHERE employee_id = $1 AND attendance_date = CURRENT_DATE`,
      [employee_id]
    );

    if (existing.rows.length === 0 || !existing.rows[0].check_in) {
      return res.status(400).json({
        success: false,
        message: "Please check in first",
      });
    }

    if (existing.rows[0].check_out) {
      return res.status(400).json({
        success: false,
        message: "Already checked out today",
      });
    }

    const result = await pool.query(
      `UPDATE attendance
       SET 
        check_out = CURRENT_TIMESTAMP,
        total_hours = ROUND(EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - check_in)) / 3600, 2)
       WHERE employee_id = $1 AND attendance_date = CURRENT_DATE
       RETURNING *`,
      [employee_id]
    );

    return res.status(200).json({
      success: true,
      message: "Check-out successful",
      attendance: result.rows[0],
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Check-out failed",
      error: error.message,
    });
  }
};

const getAttendance = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        a.id,
        a.employee_id,
        u.full_name,
        e.employee_code,
        a.attendance_date,
        a.check_in,
        a.check_out,
        a.total_hours
       FROM attendance a
       LEFT JOIN employees e ON a.employee_id = e.id
       LEFT JOIN users u ON e.user_id = u.id
       ORDER BY a.attendance_date DESC, a.id DESC`
    );

    return res.status(200).json({
      success: true,
      count: result.rows.length,
      attendance: result.rows,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to get attendance",
      error: error.message,
    });
  }
};

const getEmployeeAttendance = async (req, res) => {
  try {
    const { employeeId } = req.params;

    const result = await pool.query(
      `SELECT * FROM attendance
       WHERE employee_id = $1
       ORDER BY attendance_date DESC`,
      [employeeId]
    );

    return res.status(200).json({
      success: true,
      count: result.rows.length,
      attendance: result.rows,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to get employee attendance",
      error: error.message,
    });
  }
};

module.exports = {
  checkIn,
  checkOut,
  getAttendance,
  getEmployeeAttendance,
};