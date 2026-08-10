"use client";

import { useEffect, useState } from "react";
import { Button, Table, Space, Modal, Form, Input, InputNumber, message, Upload, DatePicker } from "antd";
import { EditOutlined, DeleteOutlined, UploadOutlined, EyeOutlined, EyeInvisibleOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import type { ColumnsType } from "antd/es/table";
import type { RcFile } from "antd/es/upload/interface";
import {
  getAllBannersAction,
  createBannerAction,
  updateBannerAction,
  deleteBannerAction,
} from "@/actions/banner";

interface Banner {
  id: number;
  imageUrl: string;
  title: string;
  final_date?: Date | null;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export default function BannerManagementPage() {
  const [form] = Form.useForm();
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [uploadedUrl, setUploadedUrl] = useState<string>("");
  const [uploading, setUploading] = useState(false);
  const [imageDimensions, setImageDimensions] = useState<{ width: number; height: number } | null>(null);

  useEffect(() => {
    loadBanners();
  }, []);

  const loadBanners = async () => {
    try {
      setLoading(true);
      const data = await getAllBannersAction();
      setBanners(data as Banner[]);
    } catch (error) {
      console.error("Error loading banners:", error);
      message.error("Failed to load banners");
    } finally {
      setLoading(false);
    }
  };

  const getImageDimensions = (file: File): Promise<{ width: number; height: number } | null> => {
    return new Promise((resolve) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        const result = e.target?.result as string;
        const img = new Image();
        img.onload = () => {
          resolve({ width: img.width, height: img.height });
        };
        img.onerror = () => resolve(null);
        img.src = result;
      };

      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    });
  };

  const handleUpload = async (file: RcFile): Promise<boolean> => {
    try {
      setUploading(true);

      // Get dimensions before upload
      const dims = await getImageDimensions(file);
      if (dims) {
        setImageDimensions(dims);
      }

      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Upload failed");
      }

      const result = await response.json();

      if (result.success && result.data?.filepath) {
        setUploadedUrl(result.data.filepath);
        form.setFieldValue("imageUrl", result.data.filepath);
        message.success("Image uploaded successfully!");
        return false;
      } else {
        message.error(result.error || "Upload failed");
        setImageDimensions(null);
        return false;
      }
    } catch (error) {
      console.error("Upload error:", error);
      message.error("Failed to upload image");
      setImageDimensions(null);
      return false;
    } finally {
      setUploading(false);
    }
  };

  const handleEdit = (record: Banner) => {
    setEditingId(record.id);
    setUploadedUrl(record.imageUrl);
    form.setFieldsValue({
      imageUrl: record.imageUrl,
      title: record.title,
      final_date: record.final_date ? dayjs(record.final_date) : null,
      order: record.order,
    });
    setIsModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    Modal.confirm({
      title: "Delete Banner",
      content: "Are you sure you want to delete this banner?",
      okText: "Delete",
      okType: "danger",
      onOk: async () => {
        try {
          const result = await deleteBannerAction(id);
          if (result.success) {
            message.success("Banner deleted successfully");
            await loadBanners();
          }
        } catch (error) {
          console.error("Error deleting banner:", error);
          message.error("Failed to delete banner");
        }
      },
    });
  };

  const handleToggleActive = async (id: number, currentStatus: boolean) => {
    try {
      const result = await updateBannerAction(id, { isActive: !currentStatus });
      if (result.success) {
        message.success(currentStatus ? "Banner hidden" : "Banner shown");
        await loadBanners();
      }
    } catch (error) {
      console.error("Error toggling banner:", error);
      message.error("Failed to update banner");
    }
  };

  const handleModalOk = async () => {
    try {
      setSubmitLoading(true);
      const values = await form.validateFields();

      if (!uploadedUrl) {
        message.error("Please upload an image");
        setSubmitLoading(false);
        return;
      }

      if (editingId) {
        const result = await updateBannerAction(editingId, {
          imageUrl: uploadedUrl,
          title: values.title,
          final_date: values.final_date ? values.final_date.toDate() : null,
          order: values.order,
        });

        if (result.success) {
          message.success("Banner updated successfully");
          form.resetFields();
          setUploadedUrl("");
          setImageDimensions(null);
          setIsModalVisible(false);
          setEditingId(null);
          await loadBanners();
        } else {
          message.error(result.error || "Failed to update banner");
        }
      } else {
        const result = await createBannerAction({
          imageUrl: uploadedUrl,
          title: values.title,
          final_date: values.final_date ? values.final_date.toDate() : undefined,
          order: values.order,
        });

        if (result.success) {
          message.success("Banner created successfully");
          form.resetFields();
          setUploadedUrl("");
          setImageDimensions(null);
          setIsModalVisible(false);
          await loadBanners();
        } else {
          message.error(result.error || "Failed to create banner");
        }
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setSubmitLoading(false);
    }
  };

  const columns: ColumnsType<Banner> = [
    {
      title: "Order",
      dataIndex: "order",
      key: "order",
      width: 80,
      sorter: (a, b) => a.order - b.order,
    },
    {
      title: "Preview",
      dataIndex: "imageUrl",
      key: "imageUrl",
      width: 150,
      render: (url: string) => (
        <div className="relative h-16 w-24 overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt="Banner preview" className="h-full w-full object-cover" />
        </div>
      ),
    },
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      width: 150,
    },
    {
      title: "Final Date",
      dataIndex: "final_date",
      key: "final_date",
      width: 150,
      render: (final_date: Date | null | undefined) =>
        final_date ? new Date(final_date).toLocaleDateString() : "No expiry",
    },
    {
      title: "Status",
      dataIndex: "isActive",
      key: "isActive",
      width: 100,
      render: (isActive: boolean) => (
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
          isActive
            ? "bg-green-100 text-green-700"
            : "bg-gray-100 text-gray-700"
        }`}>
          {isActive ? "Active" : "Hidden"}
        </span>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 150,
      fixed: "right" as const,
      render: (_: any, record: Banner) => (
        <Space size="small">
          <button
            type="button"
            onClick={() => handleToggleActive(record.id, record.isActive)}
            className={record.isActive ? "text-orange-600 hover:text-orange-800" : "text-green-600 hover:text-green-800"}
          >
            {record.isActive ? <EyeInvisibleOutlined /> : <EyeOutlined />}
          </button>
          <button
            type="button"
            onClick={() => handleEdit(record)}
            className="text-blue-600 hover:text-blue-800"
          >
            <EditOutlined />
          </button>
          <button
            type="button"
            onClick={() => handleDelete(record.id)}
            className="text-red-600 hover:text-red-800"
          >
            <DeleteOutlined />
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
            Banner Management
          </h1>
          <p className="mt-1 text-slate-600">
            Manage homepage banner images and carousel
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingId(null);
            setUploadedUrl("");
            setImageDimensions(null);
            form.resetFields();
            setIsModalVisible(true);
          }}
          className="rounded-lg bg-green-600 px-4 py-2 text-white font-semibold hover:bg-green-700 transition"
        >
          + Add Banner
        </button>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <Table
          columns={columns}
          dataSource={banners}
          loading={loading}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          scroll={{ x: 1200 }}
        />
      </div>

      <Modal
        title={editingId ? "Edit Banner" : "Add Banner"}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => {
          setIsModalVisible(false);
          form.resetFields();
          setUploadedUrl("");
          setImageDimensions(null);
          setEditingId(null);
        }}
        confirmLoading={submitLoading}
      >
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item
            label="Title"
            name="title"
            rules={[
              { required: true, message: "Please enter a title" },
              { min: 3, message: "Title must be at least 3 characters" },
            ]}
          >
            <Input placeholder="Enter banner title" />
          </Form.Item>

          <Form.Item
            label="Final Date (Banner Expiry)"
            name="final_date"
            rules={[
              { required: false },
            ]}
          >
            <DatePicker
              className="w-full"
              placeholder="Select expiry date (optional)"
              format="YYYY-MM-DD"
            />
          </Form.Item>

          <Form.Item
            label="Order"
            name="order"
            rules={[
              { required: true, message: "Please enter order" },
            ]}
          >
            <InputNumber
              className="w-full"
              placeholder="0"
              min={0}
              step={1}
            />
          </Form.Item>

          {imageDimensions && (
            <div className="rounded-lg bg-blue-50 p-3 mb-4 border border-blue-200">
              <p className="text-sm font-semibold text-blue-900">Image Dimensions</p>
              <p className="text-sm text-blue-700 mt-1">
                Width: <span className="font-bold">{imageDimensions.width}px</span> × Height:{" "}
                <span className="font-bold">{imageDimensions.height}px</span>
              </p>
            </div>
          )}

          <Form.Item
            label="Upload Image"
            name="imageUrl"
            rules={[
              { required: true, message: "Please upload an image" },
            ]}
          >
            <Upload
              name="file"
              maxCount={1}
              disabled={uploading}
              beforeUpload={handleUpload}
              accept="image/*"
              listType="picture"
              showUploadList={{
                showPreviewIcon: true,
                showRemoveIcon: true,
                showDownloadIcon: false,
              }}
            >
              <Button
                icon={<UploadOutlined />}
                disabled={uploading}
                loading={uploading}
              >
                {uploading ? "Uploading..." : "Click to Upload Banner Image"}
              </Button>
            </Upload>
            {uploadedUrl && (
              <div className="mt-3 p-3 rounded-lg bg-green-50 border border-green-200">
                <p className="text-sm text-green-700">
                  ✓ Image uploaded: {uploadedUrl}
                </p>
                {imageDimensions && (
                  <p className="text-xs text-green-600 mt-2">
                    Dimensions: {imageDimensions.width}×{imageDimensions.height}px
                  </p>
                )}
              </div>
            )}
          </Form.Item>
        </Form>
      </Modal>
    </section>
  );
}
