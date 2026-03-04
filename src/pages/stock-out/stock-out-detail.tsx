import MainLayout from "@/components/layout/MainLayout";
import { Button, Card, Descriptions, Flex, Table, Typography } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import { useStockOutQuery } from "@/redux/api/stock-out-api";
import { ArrowLeftOutlined } from "@ant-design/icons";
import StatusTag from "@/components/StatusTag";

export default function StockOutDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: stockOut, isLoading } = useStockOutQuery(id!);

  const itemColumns = [
    {
      title: "SKU",
      dataIndex: ["inventory", "sku"],
      key: "inventory_id",
    },
    {
      title: "Name",
      dataIndex: ["inventory", "name"],
      key: "inventory_name",
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "quantity",
    },
  ];

  return (
    <MainLayout>
      <Flex vertical gap={20}>
        <Flex align="center" gap={10}>
          <Button
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate("/stocks-out")}
          >
            Back to Stock Out
          </Button>
          <Typography.Title level={2}>Stock Out Details</Typography.Title>
        </Flex>

        <Card title="Transaction Information" loading={isLoading}>
          {stockOut && (
            <Descriptions column={2} bordered>
              <Descriptions.Item label="Transaction ID">
                {stockOut.data.transaction_id}
              </Descriptions.Item>
              <Descriptions.Item label="Status">
                <StatusTag status={stockOut.data.status} />
              </Descriptions.Item>
              <Descriptions.Item label="Total Items">
                {stockOut.data.total_item} items
              </Descriptions.Item>
              <Descriptions.Item label="Created At">
                {stockOut.data.created_at}
              </Descriptions.Item>
              <Descriptions.Item label="Updated At">
                {stockOut.data.updated_at}
              </Descriptions.Item>
            </Descriptions>
          )}
        </Card>

        <Card title="Items" loading={isLoading}>
          <Table
            dataSource={stockOut?.data.items}
            columns={itemColumns}
            rowKey="id"
            pagination={false}
          />
        </Card>
      </Flex>
    </MainLayout>
  );
}
