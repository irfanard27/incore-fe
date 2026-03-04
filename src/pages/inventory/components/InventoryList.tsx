import { useInventoryListQuery } from "@/redux/api/inventory-api";
import { Button, Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import type Inventory from "@/interfaces/inventory";
import { EditOutlined } from "@ant-design/icons";

export default function InventoryList() {
  const { data, isLoading } = useInventoryListQuery();

  const columns: ColumnsType<Inventory> = [
    {
      title: "SKU",
      dataIndex: "sku",
      key: "sku",
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
    },
    {
      title: "Customer",
      dataIndex: "customer",
      key: "customer",
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "quantity",
    },
    {
      title: "Reserved Qty",
      dataIndex: "reserved_quantity",
      key: "reserved_quantity",
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Button
          type="link"
          size="small"
          icon={<EditOutlined />}
          href={`/inventories/${record.id}/edit`}
        >
          Edit
        </Button>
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
