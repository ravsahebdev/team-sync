import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { getUnreadNotificationCountApi } from "../api/notificationApi";

export const UNREAD_COUNT_QUERY_KEY = ["notifications-unread-count"];

const useUnreadNotificationCount = () => {
  const employeeId = useSelector(
    (store) => store.auth.employee?._id ?? store.auth.employee?.id,
  );

  const { data } = useQuery({
    queryKey: UNREAD_COUNT_QUERY_KEY,
    queryFn: getUnreadNotificationCountApi,
    enabled: Boolean(employeeId),
    staleTime: 15 * 1000,
    refetchInterval: 30 * 1000,
  });

  return data?.unreadCount ?? 0;
};

export default useUnreadNotificationCount;
