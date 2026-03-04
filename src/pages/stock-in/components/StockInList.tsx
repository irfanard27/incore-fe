import {
  useStockInListQuery,
  useUpdateStockInStatusMutation,
} from "@/redux/api/stock-in-api";
import { Button, Table, message } from "antd";
import type { ColumnsType } from "antd/es/table";
import type { StockIn } from "@/interfaces/stock-in";
import StatusTag from "@/components/StatusTag";
import { EyeOutlined } from "@ant-design/icons";

export default function StockInList() {
  const { data, isLoading } = useStockInListQuery();
  const [updateStatus, { isLoading: isUpdating }] =
    useUpdateStockInStatusMutation();

  const handleStatusUpdate = async (
    id: string,
    status: "in_progress" | "done",
  ) => {
    try {
      await updateStatus({ id, data: { status } }).unwrap();
      message.success(`Stock in status updated to ${status}`);
    } catch (error) {
      message.error("Failed to update status");
    }
  };

  const columns: ColumnsType<StockIn> = [
    {
      title: "Transaction ID",
      dataIndex: "transaction_id",
      key: "transaction_id",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => <StatusTag status={status} />,
    },
    {
      title: "Total Items",
      dataIndex: "total_items",
      key: "total_item",
      render: (text: number) => text + " items",
    },
    {
      title: "Created At",
      dataIndex: "created_at",
      key: "created_at",
    },
    {
      title: "Updated At",
      dataIndex: "updated_at",
      key: "updated_at",
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <div style={{ display: "flex", gap: 8 }}>
          <Button
            type="link"
            size="small"
            icon={<EyeOutlined />}
            href={`/stocks-in/${record.id}`}
          >
            View
          </Button>
          {record.status === "created" && (
            <Button
              type="primary"
              size="small"
              loading={isUpdating}
              onClick={() => handleStatusUpdate(record.id, "in_progress")}
            >
              Process
            </Button>
          )}
          {record.status === "in_progress" && (
            <Button
              type="default"
              size="small"
              loading={isUpdating}
              onClick={() => handleStatusUpdate(record.id, "done")}
            >
              Complete
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <Table
      loading={isLoading}
      dataSource={data?.data}
      columns={columns}
      rowKey="id"
    />
  );
}
