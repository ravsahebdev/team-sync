import ErrorState from "../../../../shared/ui/components/error-handling/ErrorState";
import useDashboard from "../../hooks/useDashboard";
import DashboardHeader from "../components/DashboardHeader";
import DashboardStats from "../components/DashboardStats";
import RecentTasks from "../components/RecentTasks";
import DashboardSkeleton from "../components/skeleton/DashboardSkeleton";

const DashboardPage = () => {
  const { data, isPending, error, refetch, isFetching } = useDashboard();

  if (error && !data)
    return (
      <ErrorState error={error} onRetry={refetch} isRetrying={isFetching} />
    );
  if (isPending) return <DashboardSkeleton />;

  return (
    <div className="flex flex-col gap-4 sm:gap-5.5">
      <DashboardHeader />
      <DashboardStats
        totalEmployees={data?.totalEmployees}
        totalTasks={data?.totalTasks}
        completedTask={data?.completedTask}
        pendingTask={data?.pendingTask}
      />
      <RecentTasks recentTasks={data?.recentTasks} />
    </div>
  );
};

export default DashboardPage;
