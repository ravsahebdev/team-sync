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
    name: "Siddharth Joshi",
    email: "siddharth.joshi@teamsync.demo",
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
    name: "Meera Iyer",
    email: "meera.iyer@teamsync.demo",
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
  {
    name: "Sneha Patil",
    email: "sneha.patil@teamsync.demo",
    role: "employee",
    department: "Marketing",
    status: "active",
  },
  {
    name: "Arjun Mehta",
    email: "arjun.mehta@teamsync.demo",
    role: "employee",
    department: "Marketing",
    status: "active",
  },
  {
    name: "Vikram Rao",
    email: "vikram.rao@teamsync.demo",
    role: "employee",
    department: "Operations",
    status: "active",
  },
  {
    name: "Neha Sharma",
    email: "neha.sharma@teamsync.demo",
    role: "employee",
    department: "Operations",
    status: "inactive",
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
  {
    name: "Marketing",
    description: "Growth campaigns, brand positioning, and product launches.",
  },
  {
    name: "Operations",
    description: "Workplace operations, compliance, and vendor coordination.",
  },
];

const buildDemoTasks = (employeesByEmail, adminId) => {
  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;
  const pick = (email) => employeesByEmail.get(email)?._id || adminId;

  return [
    {
      title: "Build Real-Time Socket.io Presence",
      description:
        "Verify online indicators, room joins, and live typing status across clients.",
      priority: "high",
      status: "completed",
      assignedTo: pick("ananya.deshmukh@teamsync.demo"),
      createdBy: adminId,
      dueDate: new Date(now + 2 * day),
    },
    {
      title: "Optimize Employee Table Pagination & CSV Export",
      description:
        "Ensure smooth filter reset, debounced search, and OWASP-safe chunked CSV export.",
      priority: "high",
      status: "in-progress",
      assignedTo: pick("rohan.kulkarni@teamsync.demo"),
      createdBy: adminId,
      dueDate: new Date(now + 3 * day),
    },
    {
      title: "Add Compound MongoDB Indexes for Notifications",
      description:
        "Verify query plans for recipient unread count and category filters.",
      priority: "medium",
      status: "completed",
      assignedTo: pick("siddharth.joshi@teamsync.demo"),
      createdBy: adminId,
      dueDate: new Date(now + 1 * day),
    },
    {
      title: "Finalize Q2 Design System Tokens",
      description:
        "Audit dark and light mode contrast ratios across cards, tables, and modals.",
      priority: "medium",
      status: "in-progress",
      assignedTo: pick("priya.nair@teamsync.demo"),
      createdBy: adminId,
      dueDate: new Date(now + 4 * day),
    },
    {
      title: "Design Mobile Empty States & Skeletons",
      description:
        "Review responsive padding and shimmer placeholders on 360px viewports.",
      priority: "low",
      status: "todo",
      assignedTo: pick("meera.iyer@teamsync.demo"),
      createdBy: adminId,
      dueDate: new Date(now + 6 * day),
    },
    {
      title: "Prepare Monthly Attendance & Shift Audit",
      description:
        "Review check-in logs, late check-ins, and average shift hours across teams.",
      priority: "medium",
      status: "todo",
      assignedTo: pick("kabir.verma@teamsync.demo"),
      createdBy: adminId,
      dueDate: new Date(now + 5 * day),
    },
    {
      title: "Launch Product Demo Campaign Assets",
      description:
        "Prepare launch deck, product highlights, and walkthrough graphics.",
      priority: "high",
      status: "in-progress",
      assignedTo: pick("sneha.patil@teamsync.demo"),
      createdBy: adminId,
      dueDate: new Date(now + 3 * day),
    },
    {
      title: "Draft Customer Onboarding Email Sequence",
      description:
        "Write clear welcome guides for workspace admins and new team members.",
      priority: "low",
      status: "completed",
      assignedTo: pick("arjun.mehta@teamsync.demo"),
      createdBy: adminId,
      dueDate: new Date(now + 2 * day),
    },
    {
      title: "Audit Workspace Security & Rate Limits",
      description:
        "Confirm login rate limiting, helmet headers, and CORS origins in production.",
      priority: "high",
      status: "completed",
      assignedTo: pick("vikram.rao@teamsync.demo"),
      createdBy: adminId,
      dueDate: new Date(now + 1 * day),
    },
    {
      title: "Organize Shared Policy Documents in Vault",
      description:
        "Upload onboarding handbook, leave policy, and IT security checklist.",
      priority: "medium",
      status: "todo",
      assignedTo: pick("kabir.verma@teamsync.demo"),
      createdBy: adminId,
      dueDate: new Date(now + 7 * day),
    },
  ];
};

const seedDemo = async () => {
  if (!process.env.MONGO_URL) {
    throw new Error("MONGO_URL is not set in server/.env");
  }

  await connectMongo(process.env.MONGO_URL);

  const admin = await Employee.findOne({ role: "admin" });
  if (!admin) {
    throw new Error(
      'Create an admin first using: npm run seed:admin -- --name "Admin" --email "admin@teamsync.com" --password "YourPass123"',
    );
  }

  const employeesByEmail = new Map();
  let createdEmployees = 0;

  for (const item of DEMO_EMPLOYEES) {
    let emp = await Employee.findOne({ email: item.email });
    if (!emp) {
      emp = await Employee.create({
        ...item,
        password: DEMO_PASSWORD,
      });
      createdEmployees += 1;
    }
    employeesByEmail.set(item.email, emp);
  }

  const seededEmployees = Array.from(employeesByEmail.values());
  let createdDepartments = 0;

  for (const dept of DEMO_DEPARTMENTS) {
    const existing = await Department.findOne({
      name: { $regex: `^${dept.name}$`, $options: "i" },
    });
    if (!existing) {
      const members = seededEmployees
        .filter((e) => e.department === dept.name)
        .map((e) => e._id);
      await Department.create({
        ...dept,
        manager: members[0] || admin._id,
        employees: members,
      });
      createdDepartments += 1;
    }
  }

  const demoTasks = buildDemoTasks(employeesByEmail, admin._id);
  let createdTasks = 0;

  for (const taskData of demoTasks) {
    const existingTask = await Task.findOne({ title: taskData.title });
    if (!existingTask) {
      await Task.create(taskData);
      createdTasks += 1;
    }
  }

  const today = formatDateKey();
  const activeDemoEmployees = seededEmployees.filter(
    (e) => e.status === "active",
  );
  let createdAttendance = 0;

  for (let i = 0; i < Math.min(6, activeDemoEmployees.length); i += 1) {
    const emp = activeDemoEmployees[i];
    const checkInTime = new Date();
    checkInTime.setHours(9 + (i >= 4 ? 1 : 0), 15 + i * 7, 0, 0);

    const res = await Attendance.updateOne(
      { employee: emp._id, date: today },
      {
        $setOnInsert: {
          employee: emp._id,
          date: today,
          checkIn: checkInTime,
          status: i >= 4 ? "late" : "present",
          note: i % 2 === 0 ? "Office shift" : "Remote WFH",
        },
      },
      { upsert: true },
    );
    if (res.upsertedCount > 0) createdAttendance += 1;
  }

  console.log(
    `Demo seed complete! Added: ${createdEmployees} employees, ${createdDepartments} departments, ${createdTasks} tasks, ${createdAttendance} today attendance records.`,
  );
  console.log(
    `Demo employee login: ananya.deshmukh@teamsync.demo (password: ${DEMO_PASSWORD})`,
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
