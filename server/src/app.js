let express = require("express");
let path = require("path");
let cookieParser = require("cookie-parser");
let cors = require("cors");
let authRoutes = require("./routes/auth.routes");
let employeeRoutes = require("./routes/employee.routes");
let dashboardRoutes = require("./routes/dashboard.routes");
let tasksRoutes = require("./routes/tasks.routes");
let departmentRoutes = require("./routes/departments.routes");
let notificationRoutes = require("./routes/notification.routes");
let attendanceRoutes = require("./routes/attendance.routes");
let documentRoutes = require("./routes/document.routes");
let chatRoutes = require("./routes/chat.routes");
let searchRoutes = require("./routes/search.routes");
const errorMiddleware = require("./middlewares/error.middleware");
const { isAllowedOrigin } = require("./socket/socketServer");
const {
  swaggerUi,
  swaggerSpec,
  swaggerUiOptions,
} = require("./config/swagger");

let app = express();

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: function (origin, callback) {
      if (isAllowedOrigin(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true, // ← CRITICAL for cookies
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.get("/", (req, res) => {
  res.send("backend running successfully");
});

// API docs
app.get("/api-reference", (req, res) =>
  res.sendFile(path.join(__dirname, "../docs/api-reference.html")),
);
app.get("/api-docs/openapi.json", (req, res) => res.json(swaggerSpec));
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, swaggerUiOptions),
);

app.use("/api/auth", authRoutes);
app.use("/api/employee", employeeRoutes);
app.use("/api/tasks", tasksRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/chats", chatRoutes);
app.use("/api/search", searchRoutes);

app.use(errorMiddleware);

module.exports = app;
