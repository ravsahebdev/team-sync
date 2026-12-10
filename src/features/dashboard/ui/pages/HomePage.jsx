import ErrorState from "../../../../shared/ui/components/ErrorState";
import { useDashboard } from "../../hooks/useDahboard";
import DashboardHeader from "../components/DashboardHeader";
import DashboardStats from "../components/DashboardStats";
import RecentTasks from "../components/RecentTasks";
import DashboardSkeleton from "../components/skeleton/DashboardSkeleton";

const HomePage = () => {
  const { data, isPending, error, refetch } = useDashboard();

  if (error) return <ErrorState error={error} onRetry={refetch} />;
  if (isPending) return <DashboardSkeleton />;

  return (
    <div className="flex flex-col gap-5.5">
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

export default HomePage;
