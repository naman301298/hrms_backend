const swaggerJsdoc = require("swagger-jsdoc");

const serverUrl =
  process.env.API_BASE_URL || process.env.RENDER_EXTERNAL_URL || "/";

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "HRMS API",
      version: "1.0.0",
      description:
        "Node.js HRMS API with PostgreSQL, JWT, Employees, Departments, Attendance, Leave and Payroll",
    },
    servers: [
      {
        url: serverUrl,
        description: serverUrl === "/" ? "Current server" : "Configured server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
  apis: ["./routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

module.exports = swaggerSpec;
