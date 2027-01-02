import { memo } from "react";
import { Files, FolderOpen, Users, FileClock } from "lucide-react";

import StatsGrid from "../../../../../shared/ui/components/cards/StatsGrid";
import StatsCard from "../../../../../shared/ui/components/cards/StatsCard";

const DocumentStats = ({ stats }) => {
  const documentStats = [
    {
      title: "Total Documents",
      value: stats?.totalDocuments ?? "--",
      icon: Files,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: "Shared Files",
      value: stats?.sharedFiles ?? "--",
      icon: FolderOpen,
      color: "text-green-500",
      bg: "bg-green-500/10",
    },
    {
      title: "Team Access",
      value: stats?.teamAccess ?? "--",
      icon: Users,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
    {
      title: "Recent Uploads",
      value: stats?.recentUploads ?? "--",
      icon: FileClock,
      color: "text-orange-500",
      bg: "bg-orange-500/10",
    },
  ];

  return (
    <StatsGrid>
      {documentStats.map((stat) => (
        <StatsCard key={stat.title} {...stat} />
      ))}
    </StatsGrid>
  );
};

export default memo(DocumentStats);
