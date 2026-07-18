const pool = require("../config/db");

const createTables = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      full_name VARCHAR(120) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      password TEXT NOT NULL,
      role VARCHAR(30) NOT NULL DEFAULT 'employee'
        CHECK (role IN ('admin', 'hr', 'employee')),
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS departments (
      id SERIAL PRIMARY KEY,
      department_name VARCHAR(120) NOT NULL,
      description TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS employees (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
      department_id INTEGER REFERENCES departments(id) ON DELETE SET NULL,
      employee_code VARCHAR(50) NOT NULL UNIQUE,
      designation VARCHAR(120),
      salary NUMERIC(12, 2) NOT NULL DEFAULT 0,
      joining_date DATE,
      phone VARCHAR(30),
      address TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS attendance (
      id SERIAL PRIMARY KEY,
      employee_id INTEGER NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
      attendance_date DATE NOT NULL DEFAULT CURRENT_DATE,
      check_in TIMESTAMPTZ,
      check_out TIMESTAMPTZ,
      total_hours NUMERIC(5, 2),
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE (employee_id, attendance_date)
    );

    CREATE TABLE IF NOT EXISTS leave_requests (
      id SERIAL PRIMARY KEY,
      employee_id INTEGER NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
      leave_type VARCHAR(80) NOT NULL,
      start_date DATE NOT NULL,
      end_date DATE NOT NULL,
      reason TEXT,
      status VARCHAR(20) NOT NULL DEFAULT 'Pending'
        CHECK (status IN ('Pending', 'Approved', 'Rejected')),
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS payrolls (
      id SERIAL PRIMARY KEY,
      employee_id INTEGER NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
      month VARCHAR(20) NOT NULL,
      basic_salary NUMERIC(12, 2) NOT NULL DEFAULT 0,
      bonus NUMERIC(12, 2) NOT NULL DEFAULT 0,
      deductions NUMERIC(12, 2) NOT NULL DEFAULT 0,
      net_salary NUMERIC(12, 2) NOT NULL DEFAULT 0,
      generated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE (employee_id, month)
    );
  `);
};

const main = async () => {
  try {
    await createTables();
    console.log("Database tables created successfully.");
  } catch (error) {
    console.error("Failed to create database tables:", error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
};

main();
