import {
  CalendarCheck,
  Clock,
  LogIn,
  LogOut,
  RefreshCw,
  Timer,
  UserCheck,
  Users,
} from "lucide-react";

import PageHeader from "../../../../../shared/ui/components/PageHeader";
import useAttendance from "../../hooks/useAttendance";

const STATUS_BADGE = {
  present: "bg-(--status-active-bg) text-(--status-active-text)",
  late: "bg-amber-500/15 text-amber-400",
  "half-day": "bg-blue-500/15 text-blue-400",
  absent: "bg-(--status-inactive-bg) text-(--status-inactive-text)",
};

const formatTime = (value) => {
  if (!value) return "--";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "--";
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

const formatDurationMinutes = (minutes) => {
  if (!minutes || minutes <= 0) return "--";
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hrs}h ${mins}m`;
};

const formatElapsed = (totalSeconds) => {
  const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `${hrs}:${mins}:${secs}`;
};

const Attendance = () => {
  const {
    isAdmin,
    month,
    setMonth,
    note,
    setNote,
    nowMs,
    todayRecord,
    isCheckedIn,
    isCheckedOut,
    isActivelyWorking,
    elapsedSeconds,
    summary,
    records,
    isLoading,
    isError,
    refetch,
    handleCheckIn,
    isCheckingIn,
    handleCheckOut,
    isCheckingOut,
    teamDate,
    setTeamDate,
    teamSearch,
    setTeamSearch,
    teamSummary,
    teamRecords,
    isTeamLoading,
  } = useAttendance();

  const liveClock = new Date(nowMs).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const todayFormatted = new Date(nowMs).toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const summaryCards = [
    { label: "Total Logged Days", value: summary.totalDays, icon: CalendarCheck },
    { label: "On-Time Present", value: summary.presentDays, icon: UserCheck },
    { label: "Late Check-Ins", value: summary.lateDays, icon: Clock },
    {
      label: "Avg. Shift Hours",
      value: formatDurationMinutes(summary.averageWorkMinutes),
      icon: Timer,
    },
  ];

  return (
    <main className="w-full space-y-4 sm:space-y-5.5 pb-8">
      <PageHeader
        heading="Attendance"
        subtitle="Check in daily, track work hours, and review monthly attendance logs."
      />

      {/* Today's Check-In / Check-Out Card */}
      <section className="rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-medium text-(--text-muted)">
                {todayFormatted}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  isCheckedOut
                    ? "bg-blue-500/15 text-blue-400"
                    : isActivelyWorking
                      ? "bg-(--status-active-bg) text-(--status-active-text)"
                      : "bg-(--bg-hover) text-(--text-secondary)"
                }`}
              >
                {isCheckedOut
                  ? "Shift Completed"
                  : isActivelyWorking
                    ? "Working Now"
                    : "Not Checked In"}
              </span>
            </div>

            <p className="text-2xl font-bold tracking-tight text-(--text-primary) tabular-nums sm:text-3xl">
              {liveClock}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1 text-xs text-(--text-secondary)">
              <span>Check In: {formatTime(todayRecord?.checkIn)}</span>
              <span>Check Out: {formatTime(todayRecord?.checkOut)}</span>
              <span>
                Shift Timer:{" "}
                <strong className="text-(--tertiary) tabular-nums">
                  {isActivelyWorking
                    ? formatElapsed(elapsedSeconds)
                    : formatDurationMinutes(todayRecord?.workMinutes)}
                </strong>
              </span>
            </div>
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center lg:w-auto">
            {!isCheckedOut && (
              <input
                type="text"
                aria-label="Attendance shift note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                maxLength={300}
                placeholder="Optional note (e.g. WFH, client call)"
                className="min-h-11 w-full rounded-xl border border-(--border-color) bg-(--bg-main) px-3.5 text-sm text-(--text-primary) placeholder:text-(--text-muted)/70 outline-none focus:border-(--tertiary) sm:w-64"
              />
            )}

            {!isCheckedIn ? (
              <button
                type="button"
                disabled={isCheckingIn}
                onClick={handleCheckIn}
                className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-(--primary-button-bg) px-5 text-sm font-semibold text-(--primary-button-text) transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <LogIn size={17} aria-hidden="true" />
                <span>{isCheckingIn ? "Checking In..." : "Check In"}</span>
              </button>
            ) : !isCheckedOut ? (
              <button
                type="button"
                disabled={isCheckingOut}
                onClick={handleCheckOut}
                className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-600 px-5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <LogOut size={17} aria-hidden="true" />
                <span>{isCheckingOut ? "Checking Out..." : "Check Out"}</span>
              </button>
            ) : (
              <span className="inline-flex min-h-11 items-center justify-center rounded-xl border border-(--border-color) bg-(--bg-main) px-4 text-xs font-medium text-(--text-secondary)">
                Logged {formatDurationMinutes(todayRecord?.workMinutes)} today
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Monthly Summary Stats */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="flex items-center justify-between gap-3 rounded-2xl border border-(--border-color) bg-(--bg-surface) p-4 sm:p-5"
            >
              <div>
                <p className="text-xs font-medium text-(--text-muted)">
                  {card.label}
                </p>
                <p className="mt-1.5 text-2xl font-bold text-(--text-primary) tabular-nums">
                  {card.value}
                </p>
              </div>
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-(--tertiary)/10 text-(--tertiary)">
                <Icon size={20} aria-hidden="true" />
              </div>
            </div>
          );
        })}
      </section>

      {/* My Attendance History */}
      <section className="overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface)">
        <div className="flex flex-col justify-between gap-3 border-b border-(--border-color) p-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="text-base font-semibold text-(--text-primary)">
              My Attendance History
            </h2>
            <p className="mt-0.5 text-xs text-(--text-muted)">
              Total logged hours this month:{" "}
              {formatDurationMinutes(summary.totalWorkMinutes)}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="attendance-month"
              className="text-xs font-medium text-(--text-muted)"
            >
              Month
            </label>
            <input
              id="attendance-month"
              type="month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="min-h-9 rounded-xl border border-(--border-color) bg-(--bg-main) px-3 text-xs font-medium text-(--text-primary) outline-none focus:border-(--tertiary)"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-3 p-5">
            {[1, 2, 3].map((row) => (
              <div key={row} className="h-10 w-full skeleton-shimmer" />
            ))}
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-sm font-semibold text-(--text-primary)">
              Failed to load attendance history.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-(--border-color) bg-(--bg-main) px-3.5 py-2 text-xs font-medium text-(--text-primary) hover:bg-(--bg-hover)"
            >
              <RefreshCw size={14} aria-hidden="true" />
              <span>Retry</span>
            </button>
          </div>
        ) : records.length === 0 ? (
          <p className="px-4 py-12 text-center text-sm text-(--text-muted)">
            No attendance records found for {month}.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-150 border-collapse text-left text-sm">
              <thead>
                <tr className="bg-(--table-header-bg) text-xs uppercase tracking-wider text-(--text-muted)">
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Date
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Check In
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Check Out
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Duration
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Status
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Note
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-(--row-border)">
                {records.map((rec) => (
                  <tr
                    key={rec._id}
                    className="transition-colors hover:bg-(--row-hover-bg)"
                  >
                    <td className="px-5 py-3.5 font-medium text-(--text-primary) tabular-nums">
                      {rec.date}
                    </td>
                    <td className="px-5 py-3.5 text-(--text-secondary) tabular-nums">
                      {formatTime(rec.checkIn)}
                    </td>
                    <td className="px-5 py-3.5 text-(--text-secondary) tabular-nums">
                      {formatTime(rec.checkOut)}
                    </td>
                    <td className="px-5 py-3.5 text-(--text-secondary) tabular-nums">
                      {formatDurationMinutes(rec.workMinutes)}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                          STATUS_BADGE[rec.status] ||
                          "bg-(--bg-hover) text-(--text-secondary)"
                        }`}
                      >
                        {rec.status}
                      </span>
                    </td>
                    <td className="max-w-56 truncate px-5 py-3.5 text-xs text-(--text-muted)">
                      {rec.note || "--"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Admin Team Attendance Overview */}
      {isAdmin && (
        <section className="overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface)">
          <div className="flex flex-col justify-between gap-3 border-b border-(--border-color) p-4 sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-(--tertiary)/10 text-(--tertiary)">
                <Users size={19} aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-(--text-primary)">
                  Team Attendance Overview
                </h2>
                <p className="text-xs text-(--text-muted)">
                  Checked In: {teamSummary.checkedIn} · Late: {teamSummary.late}{" "}
                  · Absent: {teamSummary.absent}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="search"
                aria-label="Search team attendance"
                value={teamSearch}
                onChange={(e) => setTeamSearch(e.target.value)}
                placeholder="Search employee..."
                className="min-h-9 rounded-xl border border-(--border-color) bg-(--bg-main) px-3 text-xs text-(--text-primary) placeholder:text-(--text-muted)/70 outline-none focus:border-(--tertiary)"
              />
              <input
                type="date"
                aria-label="Select team attendance date"
                value={teamDate}
                onChange={(e) => setTeamDate(e.target.value)}
                className="min-h-9 rounded-xl border border-(--border-color) bg-(--bg-main) px-3 text-xs font-medium text-(--text-primary) outline-none focus:border-(--tertiary)"
              />
            </div>
          </div>

          {isTeamLoading ? (
            <div className="space-y-3 p-5">
              {[1, 2, 3].map((row) => (
                <div key={row} className="h-10 w-full skeleton-shimmer" />
              ))}
            </div>
          ) : teamRecords.length === 0 ? (
            <p className="px-4 py-10 text-center text-sm text-(--text-muted)">
              No team attendance records found.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-150 border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-(--table-header-bg) text-xs uppercase tracking-wider text-(--text-muted)">
                    <th scope="col" className="px-5 py-3.5 font-semibold">
                      Employee
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">
                      Department
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">
                      Check In
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">
                      Check Out
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">
                      Duration
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-(--row-border)">
                  {teamRecords.map(({ employee, attendance, status }) => (
                    <tr
                      key={employee._id}
                      className="transition-colors hover:bg-(--row-hover-bg)"
                    >
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-(--text-primary)">
                          {employee.name}
                        </p>
                        <p className="text-xs text-(--text-muted)">
                          {employee.email}
                        </p>
                      </td>
                      <td className="px-5 py-3.5 text-xs capitalize text-(--text-secondary)">
                        {employee.department || "--"}
                      </td>
                      <td className="px-5 py-3.5 text-(--text-secondary) tabular-nums">
                        {formatTime(attendance?.checkIn)}
                      </td>
                      <td className="px-5 py-3.5 text-(--text-secondary) tabular-nums">
                        {formatTime(attendance?.checkOut)}
                      </td>
                      <td className="px-5 py-3.5 text-(--text-secondary) tabular-nums">
                        {formatDurationMinutes(attendance?.workMinutes)}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                            STATUS_BADGE[status] ||
                            "bg-(--bg-hover) text-(--text-secondary)"
                          }`}
                        >
                          {status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </main>
  );
};

export default Attendance;
