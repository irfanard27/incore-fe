import MainLayout from "@/components/layout/MainLayout";
import { Button, Card, Descriptions, Flex, Table, Typography } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import { useStockInQuery } from "@/redux/api/stock-in-api";
import { ArrowLeftOutlined } from "@ant-design/icons";
import StatusTag from "@/components/StatusTag";

export default function StockInDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: stockIn, isLoading } = useStockInQuery(id!);

  const itemColumns = [
    {
      title: "SKU",
      dataIndex: ["inventory", "sku"],
      key: "inventory_id",
    },
    {
      title: "SKU",
      dataIndex: ["inventory", "name"],
      key: "inventory_id",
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
            onClick={() => navigate("/stocks-in")}
          >
            Back to Stock In
          </Button>
          <Typography.Title level={2}>Stock In Details</Typography.Title>
        </Flex>

        <Card title="Transaction Information" loading={isLoading}>
          {stockIn && (
            <Descriptions column={2} bordered>
              <Descriptions.Item label="Transaction ID">
                {stockIn.data.transaction_id}
              </Descriptions.Item>
              <Descriptions.Item label="Status">
                <StatusTag status={stockIn.data.status} />
              </Descriptions.Item>
              <Descriptions.Item label="Total Items">
                {stockIn.data.total_item} items
              </Descriptions.Item>
              <Descriptions.Item label="Created At">
                {stockIn.data.created_at}
              </Descriptions.Item>
              <Descriptions.Item label="Updated At">
                {stockIn.data.updated_at}
              </Descriptions.Item>
            </Descriptions>
          )}
        </Card>

        <Card title="Items" loading={isLoading}>
          <Table
            dataSource={stockIn?.data.items}
            columns={itemColumns}
            rowKey="id"
            pagination={false}
          />
        </Card>
      </Flex>
    </MainLayout>
  );
}
