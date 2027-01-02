import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

import {
  checkInApi,
  checkOutApi,
  getMyAttendanceApi,
  getTeamAttendanceApi,
} from "../api/attendanceApi";

const getCurrentMonthKey = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
};

const getTodayDateKey = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};

const useAttendance = () => {
  const queryClient = useQueryClient();
  const role = useSelector((store) => store.auth.employee?.role);
  const isAdmin = role === "admin";

  const [month, setMonth] = useState(getCurrentMonthKey);
  const [note, setNote] = useState("");
  const [teamDate, setTeamDate] = useState(getTodayDateKey);
  const [teamSearch, setTeamSearch] = useState("");
  const [nowMs, setNowMs] = useState(() => Date.now());

  const {
    data: myData,
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["my-attendance", { month }],
    queryFn: () => getMyAttendanceApi({ month }),
    staleTime: 60 * 1000,
    placeholderData: (prev) => prev,
  });

  const {
    data: teamData,
    isPending: isTeamPending,
    refetch: refetchTeam,
  } = useQuery({
    queryKey: ["team-attendance", { date: teamDate, search: teamSearch }],
    queryFn: () => getTeamAttendanceApi({ date: teamDate, search: teamSearch }),
    enabled: isAdmin,
    staleTime: 30 * 1000,
    placeholderData: (prev) => prev,
  });

  const todayRecord = myData?.today ?? null;
  const isCheckedIn = Boolean(todayRecord?.checkIn);
  const isCheckedOut = Boolean(todayRecord?.checkOut);
  const isActivelyWorking = isCheckedIn && !isCheckedOut;

  useEffect(() => {
    const interval = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const invalidateAttendance = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: ["my-attendance"] }),
      queryClient.invalidateQueries({ queryKey: ["team-attendance"] }),
    ]);

  const checkInMutation = useMutation({
    mutationKey: ["attendance-check-in"],
    mutationFn: () => checkInApi(note),
    onSuccess: () => {
      setNote("");
      invalidateAttendance();
      toast.success("Checked in successfully!");
    },
    onError: (err) => {
      toast.error(err?.response?.data?.message || "Failed to check in.");
    },
  });

  const checkOutMutation = useMutation({
    mutationKey: ["attendance-check-out"],
    mutationFn: () => checkOutApi(note),
    onSuccess: () => {
      setNote("");
      invalidateAttendance();
      toast.success("Checked out successfully!");
    },
    onError: (err) => {
      toast.error(err?.response?.data?.message || "Failed to check out.");
    },
  });

  const elapsedSeconds = isActivelyWorking
    ? Math.max(
        0,
        Math.floor(
          (nowMs - new Date(todayRecord.checkIn).getTime()) / 1000,
        ),
      )
    : 0;

  return {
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
    summary: myData?.summary ?? {
      totalDays: 0,
      presentDays: 0,
      lateDays: 0,
      halfDays: 0,
      totalWorkMinutes: 0,
      averageWorkMinutes: 0,
    },
    records: myData?.records ?? [],
    isLoading: isPending && !myData,
    isError: isError && !myData,
    refetch,
    handleCheckIn: () => {
      if (!checkInMutation.isPending) checkInMutation.mutate();
    },
    isCheckingIn: checkInMutation.isPending,
    handleCheckOut: () => {
      if (!checkOutMutation.isPending) checkOutMutation.mutate();
    },
    isCheckingOut: checkOutMutation.isPending,
    teamDate,
    setTeamDate,
    teamSearch,
    setTeamSearch,
    teamSummary: teamData?.summary ?? {
      totalEmployees: 0,
      checkedIn: 0,
      checkedOut: 0,
      late: 0,
      absent: 0,
    },
    teamRecords: teamData?.records ?? [],
    isTeamLoading: isTeamPending && !teamData,
    refetchTeam,
  };
};

export default useAttendance;
