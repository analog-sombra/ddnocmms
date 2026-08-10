"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Table, Space, Modal, Form, Input, InputNumber, message } from "antd";
import { EditOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import {
  getCteCcaRatesAction,
  updateCteCcaRateAction,
  initializeDefaultRates,
} from "@/actions/cte-cca-rates";

interface CteCcaRate {
  id: number;
  consentType: "CTE" | "CCA";
  category: "INDUSTRIES" | "HOTELS";
  baseAmount: number;
  perLakhAmount: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export default function CteCcaDashboardPage() {
  const router = useRouter();
  const [form] = Form.useForm();
  const [rates, setRates] = useState<CteCcaRate[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    loadRates();
  }, []);

  const loadRates = async () => {
    try {
      setLoading(true);
      const data = await getCteCcaRatesAction();
      if (data.length === 0) {
        const initResult = await initializeDefaultRates();
        if (initResult.success) {
          const updatedData = await getCteCcaRatesAction();
          setRates(updatedData as CteCcaRate[]);
          message.success("Default rates initialized");
        }
      } else {
        setRates(data as CteCcaRate[]);
      }
    } catch (error) {
      console.error("Error loading rates:", error);
      message.error("Failed to load rates");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (record: CteCcaRate) => {
    setEditingId(record.id);
    form.setFieldsValue({
      baseAmount: record.baseAmount,
      perLakhAmount: record.perLakhAmount,
    });
    setIsModalVisible(true);
  };

  const handleModalOk = async () => {
    try {
      setSubmitLoading(true);
      const values = await form.validateFields();

      if (editingId) {
        const result = await updateCteCcaRateAction(editingId, {
          baseAmount: values.baseAmount,
          perLakhAmount: values.perLakhAmount,
        });

        if (result.success) {
          message.success("Rate updated successfully");
          form.resetFields();
          setIsModalVisible(false);
          setEditingId(null);
          await loadRates();
        } else {
          message.error(result.error || "Failed to update rate");
        }
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setSubmitLoading(false);
    }
  };

  const columns: ColumnsType<CteCcaRate> = [
    {
      title: "Consent Type",
      dataIndex: "consentType",
      key: "consentType",
      width: 150,
      render: (type: string) => (
        <span className="font-semibold">
          {type === "CTE"
            ? "CTE (Consent to Establish)"
            : "CCA (Consent to Operate)"}
        </span>
      ),
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
      width: 150,
      render: (category: string) => (
        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
          {category === "INDUSTRIES" ? "Industries" : "Hotels & Hospitality"}
        </span>
      ),
    },
    {
      title: "Base Amount (₹)",
      dataIndex: "baseAmount",
      key: "baseAmount",
      width: 150,
      render: (amount: number) => `₹${amount.toLocaleString()}`,
    },
    {
      title: "Per Lakh Amount (₹)",
      dataIndex: "perLakhAmount",
      key: "perLakhAmount",
      width: 180,
      render: (amount: number) => `₹${amount.toLocaleString()}`,
    },
    {
      title: "Last Updated",
      dataIndex: "updatedAt",
      key: "updatedAt",
      width: 150,
      render: (date: string) =>
        new Date(date).toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
    },
    {
      title: "Actions",
      key: "actions",
      width: 100,
      fixed: "right" as const,
      render: (_: any, record: CteCcaRate) => (
        <Space size="small">
          <button
            type="button"
            onClick={() => handleEdit(record)}
            className="text-blue-600 hover:text-blue-800"
          >
            <EditOutlined />
          </button>
        </Space>
      ),
    },
  ];

  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            CTE/CCA Application Fee Calculator
          </h1>
          <p className="mt-1 text-slate-600">
            Manage consent application fees and rates
          </p>
        </div>
        <button
          type="button"
          onClick={loadRates}
          className="rounded-lg bg-green-600 px-4 py-2 text-white font-semibold hover:bg-green-700 transition"
        >
          ↻ Refresh
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-4 mb-6">
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            CTE - Industries
          </p>
          {rates
            .filter((r) => r.consentType === "CTE" && r.category === "INDUSTRIES")
            .map((rate) => (
              <div key={rate.id}>
                <p className="mt-2 text-lg font-bold text-slate-900">
                  ₹{rate.baseAmount.toLocaleString()}
                </p>
                <p className="text-xs text-slate-600">
                  + ₹{rate.perLakhAmount} per lakh
                </p>
              </div>
            ))}
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            CTE - Hotels
          </p>
          {rates
            .filter((r) => r.consentType === "CTE" && r.category === "HOTELS")
            .map((rate) => (
              <div key={rate.id}>
                <p className="mt-2 text-lg font-bold text-slate-900">
                  ₹{rate.baseAmount.toLocaleString()}
                </p>
                <p className="text-xs text-slate-600">
                  + ₹{rate.perLakhAmount} per lakh
                </p>
              </div>
            ))}
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            CCA - Industries
          </p>
          {rates
            .filter((r) => r.consentType === "CCA" && r.category === "INDUSTRIES")
            .map((rate) => (
              <div key={rate.id}>
                <p className="mt-2 text-lg font-bold text-slate-900">
                  ₹{rate.baseAmount.toLocaleString()}
                </p>
                <p className="text-xs text-slate-600">
                  + ₹{rate.perLakhAmount} per lakh
                </p>
              </div>
            ))}
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            CCA - Hotels
          </p>
          {rates
            .filter((r) => r.consentType === "CCA" && r.category === "HOTELS")
            .map((rate) => (
              <div key={rate.id}>
                <p className="mt-2 text-lg font-bold text-slate-900">
                  ₹{rate.baseAmount.toLocaleString()}
                </p>
                <p className="text-xs text-slate-600">
                  + ₹{rate.perLakhAmount} per lakh
                </p>
              </div>
            ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <Table
          columns={columns}
          dataSource={rates}
          loading={loading}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          scroll={{ x: 1200 }}
        />
      </div>

      <Modal
        title="Edit Rate"
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => {
          setIsModalVisible(false);
          form.resetFields();
          setEditingId(null);
        }}
        confirmLoading={submitLoading}
      >
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item
            label="Base Amount (₹)"
            name="baseAmount"
            rules={[
              { required: true, message: "Please enter base amount" },
              {
                type: "number",
                min: 0,
                message: "Amount must be greater than or equal to 0",
              },
            ]}
          >
            <InputNumber
              className="w-full"
              placeholder="Enter base amount"
              min={0}
              step={100}
            />
          </Form.Item>

          <Form.Item
            label="Per Lakh Amount (₹)"
            name="perLakhAmount"
            rules={[
              { required: true, message: "Please enter per lakh amount" },
              {
                type: "number",
                min: 0,
                message: "Amount must be greater than or equal to 0",
              },
            ]}
          >
            <InputNumber
              className="w-full"
              placeholder="Enter per lakh amount"
              min={0}
              step={50}
            />
          </Form.Item>
        </Form>
      </Modal>
    </section>
  );
}
