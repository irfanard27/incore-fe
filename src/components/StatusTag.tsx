import { Tag } from "antd";

interface StatusTagProps {
  status: string;
}

export default function StatusTag({ status }: StatusTagProps) {
  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "done":
      case "completed":
        return "success";
      case "in_progress":
      case "processing":
        return "processing";
      case "created":
      case "draft":
        return "default";
      case "cancelled":
      case "failed":
      case "error":
        return "error";
      case "warning":
        return "warning";
      default:
        return "default";
    }
  };

  const formatStatus = (status: string) => {
    if (status?.toLowerCase() === "in_progress") {
      return "In Progress";
    }
    return (
      status?.charAt(0).toUpperCase() + status?.slice(1).toLowerCase() || status
    );
  };

  return <Tag color={getStatusColor(status)}>{formatStatus(status)}</Tag>;
}
