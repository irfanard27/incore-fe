import MainLayout from "@/components/layout/MainLayout";
import { Button, Card, Flex, Form, InputNumber, message, Select } from "antd";
import { useNavigate } from "react-router-dom";
import { useCreateStockInMutation } from "@/redux/api/stock-in-api";
import { useInventoryListQuery } from "@/redux/api/inventory-api";
import type { CreateStockInParams } from "@/interfaces/stock-in";
import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
import type Inventory from "@/interfaces/inventory";

const { Option } = Select;

export function CreateStockIn() {
  const navigate = useNavigate();
  const [createStockIn, { isLoading }] = useCreateStockInMutation();
  const { data: inventoryData } = useInventoryListQuery();
  const [form] = Form.useForm();

  const onFinish = async (values: CreateStockInParams) => {
    try {
      await createStockIn(values).unwrap();
      message.success("Stock In created successfully!");
      navigate("/stocks-in");
    } catch (error) {
      message.error("Failed to create stock in");
    }
  };

  return (
    <MainLayout>
      <Flex align="center" justify="center">
        <Card title="Create Stock In" style={{ width: 800 }}>
          <Form form={form} layout="vertical" onFinish={onFinish}>
            <Form.List name="items">
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <Flex key={key} gap={10} align="baseline">
                      <Form.Item
                        {...restField}
                        name={[name, "inventory_id"]}
                        rules={[
                          {
                            required: true,
                            message: "Please select inventory!",
                          },
                        ]}
                      >
                        <Select
                          placeholder="Select inventory"
                          style={{ width: 300 }}
                        >
                          {inventoryData?.data.map((inventory: Inventory) => (
                            <Option key={inventory.id} value={inventory.id}>
                              {inventory.name} ({inventory.sku})
                            </Option>
                          ))}
                        </Select>
                      </Form.Item>

                      <Form.Item
                        {...restField}
                        name={[name, "quantity"]}
                        rules={[
                          { required: true, message: "Please input quantity!" },
                          {
                            type: "number",
                            min: 1,
                            message: "Quantity must be at least 1!",
                          },
                        ]}
                      >
                        <InputNumber
                          placeholder="Quantity"
                          min={1}
                          style={{ width: 150 }}
                        />
                      </Form.Item>

                      <MinusCircleOutlined onClick={() => remove(name)} />
                    </Flex>
                  ))}
                  <Form.Item>
                    <Button
                      type="dashed"
                      onClick={() => add()}
                      block
                      icon={<PlusOutlined />}
                    >
                      Add Item
                    </Button>
                  </Form.Item>
                </>
              )}
            </Form.List>

            <Form.Item>
              <Flex gap={10}>
                <Button type="primary" htmlType="submit" loading={isLoading}>
                  Submit
                </Button>
                <Button onClick={() => navigate("/stocks-in")}>Cancel</Button>
              </Flex>
            </Form.Item>
          </Form>
        </Card>
      </Flex>
    </MainLayout>
  );
}
