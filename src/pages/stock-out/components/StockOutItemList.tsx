import { useStockOutItemListQuery } from "@/redux/api/stock-out-api";
import { Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import type { StockOutItem } from "@/interfaces/stock-out";

interface StockOutItemListProps {
  stockOutId: string;
}

export default function StockOutItemList({ stockOutId }: StockOutItemListProps) {
  const { data, isLoading } = useStockOutItemListQuery(stockOutId);

  const columns: ColumnsType<StockOutItem> = [
    {
      title: "Inventory ID",
      dataIndex: "inventory_id",
      key: "inventory_id",
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "quantity",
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
