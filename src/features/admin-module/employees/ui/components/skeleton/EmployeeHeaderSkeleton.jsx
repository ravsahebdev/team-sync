import { memo } from "react";
import PageHeaderSkeleton from "../../../../../../shared/ui/components/skeleton/PageHeaderSkeleton";

const EmployeeHeaderSkeleton = () => {
  return <PageHeaderSkeleton showAction className="h-33 flex-col items-start sm:flex-row" />;
};

export default memo(EmployeeHeaderSkeleton);
