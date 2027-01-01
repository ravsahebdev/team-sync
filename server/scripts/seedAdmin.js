require("dotenv").config();
const mongoose = require("mongoose");
const { connectMongo } = require("../src/config/db");
const Employee = require("../src/models/employee.model");

const parseArgs = (argv) => {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token.startsWith("--") && argv[i + 1] && !argv[i + 1].startsWith("--")) {
      args[token.slice(2)] = argv[i + 1];
      i += 1;
    }
  }
  return args;
};

const seedAdmin = async () => {
  if (!process.env.MONGO_URL) {
    throw new Error("MONGO_URL is not set in server/.env");
  }

  const args = parseArgs(process.argv.slice(2));
  const name = (args.name || process.env.ADMIN_NAME || "Admin").trim();
  const email = (args.email || process.env.ADMIN_EMAIL || "")
    .trim()
    .toLowerCase();
  const password = args.password || process.env.ADMIN_PASSWORD || "";
  const department = (
    args.department ||
    process.env.ADMIN_DEPARTMENT ||
    "management"
  )
    .trim()
    .toLowerCase();

  if (!email || !password) {
    throw new Error(
      "Provide admin credentials via CLI (--email <email> --password <password> [--name <name>]) or ADMIN_EMAIL & ADMIN_PASSWORD in server/.env"
    );
  }

  if (password.length < 6) {
    throw new Error("Admin password must be at least 6 characters long.");
  }

  await connectMongo(process.env.MONGO_URL);

  const existing = await Employee.findOne({ email });
  if (existing) {
    console.log(`Admin already exists with email: ${existing.email} (role: ${existing.role})`);
    return;
  }

  const admin = await Employee.create({
    name,
    email,
    password,
    role: "admin",
    department,
    status: "active",
  });

  console.log(`Admin created: ${admin.email} (role: ${admin.role})`);
};

seedAdmin()
  .catch((error) => {
    console.error("Failed to seed admin:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  });
