const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const open = require("open");
require("dotenv").config();

const swaggerSpec = require("./config/swagger");

const authRoutes = require("./routes/authRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const departmentRoutes = require("./routes/departmentRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");
const leaveRoutes = require("./routes/leaveRoutes");
const payrollRoutes = require("./routes/payrollRoutes");

const app = express();

app.set("trust proxy", 1);

app.use(cors());
app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/", (req, res) => {
  const baseUrl = `${req.protocol}://${req.get("host")}`;

  res.status(200).json({
    success: true,
    message: "HRMS API is running",
    swagger: `${baseUrl}/api-docs`,
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/leaves", leaveRoutes);
app.use("/api/payrolls", payrollRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  const externalUrl =
    process.env.RENDER_EXTERNAL_URL || process.env.API_BASE_URL || "";
  const swaggerUrl = externalUrl
    ? `${externalUrl.replace(/\/$/, "")}/api-docs`
    : `http://localhost:${PORT}/api-docs`;

  console.log(`Server running on port ${PORT}`);
  console.log(`Swagger docs running at ${swaggerUrl}`);

  if (process.env.NODE_ENV === "production") {
    return;
  }

  try {
    await open(`http://localhost:${PORT}/api-docs`);
  } catch (error) {
    console.log(
      "Could not auto-open Swagger. Open manually:",
      `http://localhost:${PORT}/api-docs`
    );
  }
});
