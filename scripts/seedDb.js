const bcrypt = require("bcryptjs");
const pool = require("../config/db");

const DEFAULT_PASSWORD = "Password@123";

const departments = [
  {
    department_name: "Human Resources",
    description: "Recruitment, employee relations, and policy support",
  },
  {
    department_name: "Engineering",
    description: "Product development and platform maintenance",
  },
  {
    department_name: "Finance",
    description: "Payroll, billing, and financial reporting",
  },
  {
    department_name: "Sales",
    description: "Business development and client acquisition",
  },
  {
    department_name: "Operations",
    description: "Office operations and vendor coordination",
  },
  {
    department_name: "Customer Support",
    description: "Customer onboarding and support tickets",
  },
];

const people = [
  {
    full_name: "Aarav Sharma",
    email: "aarav.sharma@hrms.local",
    role: "admin",
    employee_code: "EMP001",
    department_name: "Human Resources",
    designation: "HRMS Administrator",
    salary: 95000,
    joining_date: "2023-04-03",
    phone: "+91 98765 10001",
    address: "Andheri East, Mumbai, Maharashtra",
  },
  {
    full_name: "Priya Nair",
    email: "priya.nair@hrms.local",
    role: "hr",
    employee_code: "EMP002",
    department_name: "Human Resources",
    designation: "HR Manager",
    salary: 82000,
    joining_date: "2023-08-16",
    phone: "+91 98765 10002",
    address: "Indiranagar, Bengaluru, Karnataka",
  },
  {
    full_name: "Rohan Mehta",
    email: "rohan.mehta@hrms.local",
    role: "employee",
    employee_code: "EMP003",
    department_name: "Engineering",
    designation: "Backend Developer",
    salary: 74000,
    joining_date: "2024-01-08",
    phone: "+91 98765 10003",
    address: "Powai, Mumbai, Maharashtra",
  },
  {
    full_name: "Ananya Iyer",
    email: "ananya.iyer@hrms.local",
    role: "employee",
    employee_code: "EMP004",
    department_name: "Engineering",
    designation: "Frontend Developer",
    salary: 70000,
    joining_date: "2024-02-12",
    phone: "+91 98765 10004",
    address: "T. Nagar, Chennai, Tamil Nadu",
  },
  {
    full_name: "Kabir Khan",
    email: "kabir.khan@hrms.local",
    role: "employee",
    employee_code: "EMP005",
    department_name: "Sales",
    designation: "Sales Executive",
    salary: 58000,
    joining_date: "2024-06-10",
    phone: "+91 98765 10005",
    address: "Saket, New Delhi",
  },
  {
    full_name: "Meera Patel",
    email: "meera.patel@hrms.local",
    role: "employee",
    employee_code: "EMP006",
    department_name: "Finance",
    designation: "Accounts Executive",
    salary: 62000,
    joining_date: "2023-11-20",
    phone: "+91 98765 10006",
    address: "Navrangpura, Ahmedabad, Gujarat",
  },
  {
    full_name: "Vikram Singh",
    email: "vikram.singh@hrms.local",
    role: "employee",
    employee_code: "EMP007",
    department_name: "Operations",
    designation: "Operations Lead",
    salary: 68000,
    joining_date: "2024-03-18",
    phone: "+91 98765 10007",
    address: "Vaishali Nagar, Jaipur, Rajasthan",
  },
  {
    full_name: "Neha Gupta",
    email: "neha.gupta@hrms.local",
    role: "employee",
    employee_code: "EMP008",
    department_name: "Customer Support",
    designation: "Support Specialist",
    salary: 52000,
    joining_date: "2024-07-01",
    phone: "+91 98765 10008",
    address: "Kothrud, Pune, Maharashtra",
  },
  {
    full_name: "Arjun Reddy",
    email: "arjun.reddy@hrms.local",
    role: "employee",
    employee_code: "EMP009",
    department_name: "Engineering",
    designation: "DevOps Engineer",
    salary: 78000,
    joining_date: "2023-12-04",
    phone: "+91 98765 10009",
    address: "Madhapur, Hyderabad, Telangana",
  },
];

const attendanceRecords = [
  ["EMP003", "2026-07-01", "09:28:00", "18:05:00", 8.62],
  ["EMP004", "2026-07-01", "09:45:00", "18:20:00", 8.58],
  ["EMP005", "2026-07-01", "10:02:00", "18:40:00", 8.63],
  ["EMP006", "2026-07-01", "09:35:00", "18:10:00", 8.58],
  ["EMP007", "2026-07-02", "09:20:00", "18:00:00", 8.67],
  ["EMP008", "2026-07-02", "09:55:00", "18:30:00", 8.58],
  ["EMP009", "2026-07-02", "09:40:00", "18:15:00", 8.58],
  ["EMP003", "2026-07-03", "09:32:00", "18:12:00", 8.67],
  ["EMP004", "2026-07-03", "09:48:00", "18:05:00", 8.28],
  ["EMP005", "2026-07-03", "10:00:00", "18:32:00", 8.53],
  ["EMP006", "2026-07-06", "09:30:00", "18:08:00", 8.63],
  ["EMP007", "2026-07-06", "09:25:00", "18:02:00", 8.62],
  ["EMP008", "2026-07-06", "09:50:00", "18:25:00", 8.58],
  ["EMP009", "2026-07-06", "09:38:00", "18:10:00", 8.53],
];

const leaveRequests = [
  {
    employee_code: "EMP003",
    leave_type: "Casual Leave",
    start_date: "2026-07-15",
    end_date: "2026-07-16",
    reason: "Family function in Pune",
    status: "Pending",
  },
  {
    employee_code: "EMP004",
    leave_type: "Sick Leave",
    start_date: "2026-07-04",
    end_date: "2026-07-04",
    reason: "Fever and doctor consultation",
    status: "Approved",
  },
  {
    employee_code: "EMP005",
    leave_type: "Earned Leave",
    start_date: "2026-08-10",
    end_date: "2026-08-12",
    reason: "Travel to hometown for Raksha Bandhan",
    status: "Pending",
  },
  {
    employee_code: "EMP008",
    leave_type: "Casual Leave",
    start_date: "2026-07-22",
    end_date: "2026-07-22",
    reason: "Personal work",
    status: "Rejected",
  },
];

const payrollRecords = [
  ["EMP003", "2026-07", 5000, 1200],
  ["EMP004", "2026-07", 4500, 1000],
  ["EMP005", "2026-07", 8000, 1500],
  ["EMP006", "2026-07", 3000, 900],
  ["EMP007", "2026-07", 4000, 1100],
  ["EMP008", "2026-07", 2500, 700],
  ["EMP009", "2026-07", 5500, 1300],
];

const getDepartmentIdByName = async (client, departmentName) => {
  const result = await client.query(
    "SELECT id FROM departments WHERE department_name = $1",
    [departmentName]
  );

  return result.rows[0].id;
};

const getEmployeeByCode = async (client, employeeCode) => {
  const result = await client.query(
    "SELECT id, salary FROM employees WHERE employee_code = $1",
    [employeeCode]
  );

  return result.rows[0];
};

const seedDepartments = async (client) => {
  for (const department of departments) {
    const existing = await client.query(
      "SELECT id FROM departments WHERE department_name = $1",
      [department.department_name]
    );

    if (existing.rows.length > 0) {
      await client.query(
        `UPDATE departments
         SET description = $1
         WHERE department_name = $2`,
        [department.description, department.department_name]
      );
      continue;
    }

    await client.query(
      `INSERT INTO departments (department_name, description)
       VALUES ($1, $2)`,
      [department.department_name, department.description]
    );
  }
};

const seedUsersAndEmployees = async (client) => {
  const passwordHash = await bcrypt.hash(DEFAULT_PASSWORD, 10);

  for (const person of people) {
    const userResult = await client.query(
      `INSERT INTO users (full_name, email, password, role)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (email)
       DO UPDATE SET
        full_name = EXCLUDED.full_name,
        role = EXCLUDED.role
       RETURNING id`,
      [person.full_name, person.email, passwordHash, person.role]
    );

    const departmentId = await getDepartmentIdByName(
      client,
      person.department_name
    );

    await client.query(
      `INSERT INTO employees
       (user_id, department_id, employee_code, designation, salary, joining_date, phone, address)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       ON CONFLICT (employee_code)
       DO UPDATE SET
        department_id = EXCLUDED.department_id,
        designation = EXCLUDED.designation,
        salary = EXCLUDED.salary,
        joining_date = EXCLUDED.joining_date,
        phone = EXCLUDED.phone,
        address = EXCLUDED.address`,
      [
        userResult.rows[0].id,
        departmentId,
        person.employee_code,
        person.designation,
        person.salary,
        person.joining_date,
        person.phone,
        person.address,
      ]
    );
  }
};

const seedAttendance = async (client) => {
  for (const [employeeCode, date, checkIn, checkOut, totalHours] of attendanceRecords) {
    const employee = await getEmployeeByCode(client, employeeCode);

    await client.query(
      `INSERT INTO attendance
       (employee_id, attendance_date, check_in, check_out, total_hours)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (employee_id, attendance_date)
       DO UPDATE SET
        check_in = EXCLUDED.check_in,
        check_out = EXCLUDED.check_out,
        total_hours = EXCLUDED.total_hours`,
      [
        employee.id,
        date,
        `${date} ${checkIn}+05:30`,
        `${date} ${checkOut}+05:30`,
        totalHours,
      ]
    );
  }
};

const seedLeaveRequests = async (client) => {
  for (const leave of leaveRequests) {
    const employee = await getEmployeeByCode(client, leave.employee_code);
    const existing = await client.query(
      `SELECT id FROM leave_requests
       WHERE employee_id = $1
        AND leave_type = $2
        AND start_date = $3
        AND end_date = $4`,
      [employee.id, leave.leave_type, leave.start_date, leave.end_date]
    );

    if (existing.rows.length > 0) {
      await client.query(
        `UPDATE leave_requests
         SET reason = $1, status = $2
         WHERE id = $3`,
        [leave.reason, leave.status, existing.rows[0].id]
      );
      continue;
    }

    await client.query(
      `INSERT INTO leave_requests
       (employee_id, leave_type, start_date, end_date, reason, status)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        employee.id,
        leave.leave_type,
        leave.start_date,
        leave.end_date,
        leave.reason,
        leave.status,
      ]
    );
  }
};

const seedPayrolls = async (client) => {
  for (const [employeeCode, month, bonus, deductions] of payrollRecords) {
    const employee = await getEmployeeByCode(client, employeeCode);
    const basicSalary = Number(employee.salary || 0);
    const netSalary = basicSalary + bonus - deductions;

    await client.query(
      `INSERT INTO payrolls
       (employee_id, month, basic_salary, bonus, deductions, net_salary)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (employee_id, month)
       DO UPDATE SET
        basic_salary = EXCLUDED.basic_salary,
        bonus = EXCLUDED.bonus,
        deductions = EXCLUDED.deductions,
        net_salary = EXCLUDED.net_salary,
        generated_at = CURRENT_TIMESTAMP`,
      [employee.id, month, basicSalary, bonus, deductions, netSalary]
    );
  }
};

const printSummary = async (client) => {
  const result = await client.query(`
    SELECT 'departments' AS table_name, COUNT(*)::int AS total FROM departments
    UNION ALL
    SELECT 'users', COUNT(*)::int FROM users
    UNION ALL
    SELECT 'employees', COUNT(*)::int FROM employees
    UNION ALL
    SELECT 'attendance', COUNT(*)::int FROM attendance
    UNION ALL
    SELECT 'leave_requests', COUNT(*)::int FROM leave_requests
    UNION ALL
    SELECT 'payrolls', COUNT(*)::int FROM payrolls
    ORDER BY table_name;
  `);

  console.table(result.rows);
};

const main = async () => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");
    await seedDepartments(client);
    await seedUsersAndEmployees(client);
    await seedAttendance(client);
    await seedLeaveRequests(client);
    await seedPayrolls(client);
    await client.query("COMMIT");

    console.log("Indian sample data inserted successfully.");
    console.log(`Sample login password for all seeded users: ${DEFAULT_PASSWORD}`);
    await printSummary(client);
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Failed to insert sample data:", error.message);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
};

main();
