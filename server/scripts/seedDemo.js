require("dotenv").config();
const mongoose = require("mongoose");
const { connectMongo } = require("../src/config/db");
const Employee = require("../src/models/employee.model");
const Department = require("../src/models/department.model");
const Task = require("../src/models/task.model");
const Attendance = require("../src/models/attendance.model");
const { formatDateKey } = require("../src/services/attendance.service");

const DEMO_PASSWORD = process.env.DEMO_USER_PASSWORD || "Demo@123";

const DEMO_EMPLOYEES = [
  {
    name: "Ananya Deshmukh",
    email: "ananya.deshmukh@teamsync.demo",
    role: "employee",
    department: "Engineering",
    status: "active",
  },
  {
    name: "Rohan Kulkarni",
    email: "rohan.kulkarni@teamsync.demo",
    role: "employee",
    department: "Engineering",
    status: "active",
  },
  {
    name: "Priya Nair",
    email: "priya.nair@teamsync.demo",
    role: "employee",
    department: "Design",
    status: "active",
  },
  {
    name: "Kabir Verma",
    email: "kabir.verma@teamsync.demo",
    role: "employee",
    department: "HR",
    status: "active",
  },
];

const DEMO_DEPARTMENTS = [
  {
    name: "Engineering",
    description: "Core product development, APIs, and platform reliability.",
  },
  {
    name: "Design",
    description: "Product design systems, UX research, and interface craft.",
  },
  {
    name: "HR",
    description: "People operations, onboarding, and team culture.",
  },
];

const seedDemo = async () => {
  if (!process.env.MONGO_URL) {
    throw new Error("MONGO_URL is not set in server/.env");
  }

  await connectMongo(process.env.MONGO_URL);

  const admin = await Employee.findOne({ role: "admin" });
  if (!admin) {
    throw new Error(
      "Create an admin first using: npm run seed:admin -- --name \"Admin\" --email \"admin@teamsync.com\" --password \"YourPass123\"",
    );
  }

  const seededEmployees = [];
  for (const item of DEMO_EMPLOYEES) {
    let emp = await Employee.findOne({ email: item.email });
    if (!emp) {
      emp = await Employee.create({
        ...item,
        password: DEMO_PASSWORD,
      });
    }
    seededEmployees.push(emp);
  }

  for (const dept of DEMO_DEPARTMENTS) {
    const existing = await Department.findOne({ name: dept.name });
    if (!existing) {
      const members = seededEmployees
        .filter((e) => e.department === dept.name)
        .map((e) => e._id);
      await Department.create({
        ...dept,
        manager: members[0] || admin._id,
        employees: members,
      });
    }
  }

  const existingTaskCount = await Task.countDocuments();
  if (existingTaskCount === 0) {
    const now = Date.now();
    const day = 24 * 60 * 60 * 1000;

    await Task.insertMany([
      {
        title: "Build Real-Time Socket.io Presence",
        description: "Verify online indicators and typing status across clients.",
        priority: "high",
        status: "completed",
        assignedTo: seededEmployees[0]._id,
        createdBy: admin._id,
        dueDate: new Date(now + 2 * day),
      },
      {
        title: "Finalize Q2 Design System Tokens",
        description: "Audit dark/light mode contrast ratios for dashboard cards.",
        priority: "medium",
        status: "in-progress",
        assignedTo: seededEmployees[2]._id,
        createdBy: admin._id,
        dueDate: new Date(now + 4 * day),
      },
      {
        title: "Prepare Monthly Attendance Report",
        description: "Review check-in logs and late arrivals across teams.",
        priority: "low",
        status: "todo",
        assignedTo: seededEmployees[3]._id,
        createdBy: admin._id,
        dueDate: new Date(now + 6 * day),
      },
      {
        title: "Optimize Employee Table Pagination",
        description: "Ensure smooth filter reset and debounced search behavior.",
        priority: "high",
        status: "in-progress",
        assignedTo: seededEmployees[1]._id,
        createdBy: admin._id,
        dueDate: new Date(now + 3 * day),
      },
    ]);
  }

  const today = formatDateKey();
  const checkInBase = new Date();
  checkInBase.setHours(9, 30, 0, 0);

  for (const emp of seededEmployees.slice(0, 3)) {
    await Attendance.updateOne(
      { employee: emp._id, date: today },
      {
        $setOnInsert: {
          employee: emp._id,
          date: today,
          checkIn: checkInBase,
          status: "present",
          note: "Demo shift check-in",
        },
      },
      { upsert: true },
    );
  }

  console.log(
    `Demo seed complete: ${seededEmployees.length} employees, ${DEMO_DEPARTMENTS.length} departments, sample tasks & today's attendance ready.`,
  );
  console.log(
    `Demo employee login: ${DEMO_EMPLOYEES[0].email} (password from DEMO_USER_PASSWORD or Demo@123)`,
  );
};

seedDemo()
  .catch((error) => {
    console.error("Failed to seed demo data:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  });
