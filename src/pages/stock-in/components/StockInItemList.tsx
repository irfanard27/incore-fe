import { useStockInItemListQuery } from "@/redux/api/stock-in-api";
import { Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import type { StockInItem } from "@/interfaces/stock-in";

interface StockInItemListProps {
  stockInId: string;
}

export default function StockInItemList({ stockInId }: StockInItemListProps) {
  const { data, isLoading } = useStockInItemListQuery(stockInId);

  const columns: ColumnsType<StockInItem> = [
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
