const Attendance = require("../models/attendance.model");
const Employee = require("../models/employee.model");
const ApiError = require("../utils/ApiError");

const DATE_KEY_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const MONTH_KEY_REGEX = /^\d{4}-\d{2}$/;

const formatDateKey = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const formatMonthKey = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
};

const checkInService = async (empId, rawNote = "") => {
  const now = new Date();
  const todayKey = formatDateKey(now);

  const existing = await Attendance.findOne({
    employee: empId,
    date: todayKey,
  });

  if (existing) {
    throw new ApiError(409, "You have already checked in today");
  }

  const note =
    typeof rawNote === "string" ? rawNote.trim().slice(0, 300) : "";

  const isLate =
    now.getHours() > 10 || (now.getHours() === 10 && now.getMinutes() > 0);

  try {
    const record = await Attendance.create({
      employee: empId,
      date: todayKey,
      checkIn: now,
      status: isLate ? "late" : "present",
      note,
    });

    return record;
  } catch (error) {
    if (error?.code === 11000) {
      throw new ApiError(409, "You have already checked in today");
    }
    throw error;
  }
};

const checkOutService = async (empId, rawNote) => {
  const now = new Date();
  const todayKey = formatDateKey(now);

  const record = await Attendance.findOne({
    employee: empId,
    date: todayKey,
  });

  if (!record) {
    throw new ApiError(400, "You need to check in before checking out");
  }

  if (record.checkOut) {
    throw new ApiError(409, "You have already checked out today");
  }

  const diffMs = Math.max(0, now.getTime() - new Date(record.checkIn).getTime());
  const workMinutes = Math.max(1, Math.round(diffMs / 60000));

  record.checkOut = now;
  record.workMinutes = workMinutes;

  if (workMinutes < 240) {
    record.status = "half-day";
  }

  if (typeof rawNote === "string" && rawNote.trim()) {
    record.note = rawNote.trim().slice(0, 300);
  }

  await record.save();

  return record;
};

const getMyAttendanceService = async (empId, query = {}) => {
  const month =
    typeof query.month === "string" && query.month.trim()
      ? query.month.trim()
      : formatMonthKey();

  if (!MONTH_KEY_REGEX.test(month)) {
    throw new ApiError(400, "Invalid month format. Expected YYYY-MM");
  }

  const parsedPage = Number.parseInt(query.page, 10);
  const parsedLimit = Number.parseInt(query.limit, 10);
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const limit =
    Number.isInteger(parsedLimit) && parsedLimit > 0
      ? Math.min(parsedLimit, 50)
      : 31;
  const skip = (page - 1) * limit;

  const todayKey = formatDateKey();
  const monthFilter = {
    employee: empId,
    date: { $regex: `^${month}-` },
  };

  const [todayRecord, monthRecords, paginatedRecords, total] =
    await Promise.all([
      Attendance.findOne({ employee: empId, date: todayKey }),
      Attendance.find(monthFilter).select("status workMinutes checkOut"),
      Attendance.find(monthFilter)
        .sort({ date: -1 })
        .skip(skip)
        .limit(limit),
      Attendance.countDocuments(monthFilter),
    ]);

  let presentDays = 0;
  let lateDays = 0;
  let halfDays = 0;
  let totalWorkMinutes = 0;
  let completedShifts = 0;

  for (const item of monthRecords) {
    if (item.status === "present") presentDays += 1;
    else if (item.status === "late") lateDays += 1;
    else if (item.status === "half-day") halfDays += 1;

    if (item.workMinutes > 0) {
      totalWorkMinutes += item.workMinutes;
      completedShifts += 1;
    }
  }

  return {
    month,
    today: todayRecord,
    summary: {
      totalDays: monthRecords.length,
      presentDays,
      lateDays,
      halfDays,
      totalWorkMinutes,
      averageWorkMinutes:
        completedShifts > 0
          ? Math.round(totalWorkMinutes / completedShifts)
          : 0,
    },
    records: paginatedRecords,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

const getTeamAttendanceService = async (query = {}) => {
  const date =
    typeof query.date === "string" && query.date.trim()
      ? query.date.trim()
      : formatDateKey();

  if (!DATE_KEY_REGEX.test(date)) {
    throw new ApiError(400, "Invalid date format. Expected YYYY-MM-DD");
  }

  const search =
    typeof query.search === "string" ? query.search.trim().toLowerCase() : "";

  const [employees, records] = await Promise.all([
    Employee.find({ status: "active" })
      .select("name email department role avatar")
      .sort({ name: 1 }),
    Attendance.find({ date }),
  ]);

  const recordByEmpId = new Map(
    records.map((rec) => [String(rec.employee), rec]),
  );

  let checkedIn = 0;
  let checkedOut = 0;
  let late = 0;
  let absent = 0;

  const merged = employees.map((emp) => {
    const rec = recordByEmpId.get(String(emp._id)) || null;
    if (!rec) {
      absent += 1;
    } else {
      checkedIn += 1;
      if (rec.checkOut) checkedOut += 1;
      if (rec.status === "late") late += 1;
    }

    return {
      employee: emp,
      attendance: rec,
      status: rec ? rec.status : "absent",
    };
  });

  const filteredRecords = search
    ? merged.filter(
        ({ employee }) =>
          employee.name?.toLowerCase().includes(search) ||
          employee.email?.toLowerCase().includes(search) ||
          employee.department?.toLowerCase().includes(search),
      )
    : merged;

  return {
    date,
    summary: {
      totalEmployees: employees.length,
      checkedIn,
      checkedOut,
      late,
      absent,
    },
    records: filteredRecords,
  };
};

module.exports = {
  formatDateKey,
  formatMonthKey,
  checkInService,
  checkOutService,
  getMyAttendanceService,
  getTeamAttendanceService,
};
