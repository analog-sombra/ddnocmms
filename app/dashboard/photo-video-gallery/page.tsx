"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input, Select, Table, Space, Modal, Form, Upload, message } from "antd";
import { DeleteOutlined, EditOutlined, UploadOutlined } from "@ant-design/icons";
import type { UploadFile, RcFile } from "antd/es/upload/interface";
import {
  uploadPhotoVideoAction,
  getPhotoVideoGalleryAction,
  deletePhotoVideoAction,
} from "@/actions/photo-video-gallery";

interface PhotoVideoItem {
  id: number;
  title: string;
  description: string;
  type: "PHOTO" | "VIDEO";
  url: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export default function PhotoVideoGalleryPage() {
  const router = useRouter();
  const [form] = Form.useForm();
  const [items, setItems] = useState<PhotoVideoItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [uploadedUrl, setUploadedUrl] = useState<string>("");
  const [uploading, setUploading] = useState(false);
  const [dimensions, setDimensions] = useState<{ width: number; height: number } | null>(null);

  const getMediaDimensions = (
    file: File
  ): Promise<{ width: number; height: number } | null> => {
    return new Promise((resolve) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        const result = e.target?.result as string;

        if (file.type.startsWith("image/")) {
          const img = new Image();
          img.onload = () => {
            resolve({ width: img.width, height: img.height });
          };
          img.onerror = () => resolve(null);
          img.src = result;
        } else if (file.type.startsWith("video/")) {
          const video = document.createElement("video");
          video.onloadedmetadata = () => {
            resolve({ width: video.videoWidth, height: video.videoHeight });
          };
          video.onerror = () => resolve(null);
          video.src = result;
        } else {
          resolve(null);
        }
      };

      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    });
  };

  const handleUpload = async (file: RcFile): Promise<boolean> => {
    try {
      setUploading(true);
      
      // Get dimensions before upload
      const dims = await getMediaDimensions(file);
      if (dims) {
        setDimensions(dims);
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
        form.setFieldValue("url", result.data.filepath);
        message.success("File uploaded successfully!");
        return false; // Prevent default upload behavior
      } else {
        message.error(result.error || "Upload failed");
        setDimensions(null);
        return false;
      }
    } catch (error) {
      console.error("Upload error:", error);
      message.error("Failed to upload file");
      setDimensions(null);
      return false;
    } finally {
      setUploading(false);
    }
  };

  const columns = [
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      width: 150,
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      width: 200,
      ellipsis: true,
    },
    {
      title: "Type",
      dataIndex: "type",
      key: "type",
      width: 100,
      render: (type: string) => (
        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
          {type}
        </span>
      ),
    },
    {
      title: "URL",
      dataIndex: "url",
      key: "url",
      width: 200,
      ellipsis: true,
      render: (url: string) => (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
        >
          View
        </a>
      ),
    },
    {
      title: "Created",
      dataIndex: "createdAt",
      key: "createdAt",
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
      render: (_: any, record: PhotoVideoItem) => (
        <Space size="small">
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

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      setLoading(true);
      const data = await getPhotoVideoGalleryAction();
      setItems(data as PhotoVideoItem[]);
    } catch (error) {
      console.error("Error loading items:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (record: PhotoVideoItem) => {
    setEditingId(record.id);
    setUploadedUrl(record.url);
    form.setFieldsValue({
      title: record.title,
      description: record.description,
      type: record.type,
      url: record.url,
    });
    setIsModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    Modal.confirm({
      title: "Delete Item",
      content: "Are you sure you want to delete this item?",
      okText: "Delete",
      okType: "danger",
      onOk: async () => {
        try {
          await deletePhotoVideoAction(id);
          await loadItems();
        } catch (error) {
          console.error("Error deleting item:", error);
        }
      },
    });
  };

  const handleModalOk = async () => {
    try {
      setSubmitLoading(true);
      const values = await form.validateFields();

      if (!uploadedUrl) {
        message.error("Please upload a file");
        setSubmitLoading(false);
        return;
      }

      await uploadPhotoVideoAction({
        title: values.title,
        description: values.description,
        type: values.type,
        url: uploadedUrl,
      });

      form.resetFields();
      setUploadedUrl("");
      setDimensions(null);
      setIsModalVisible(false);
      setEditingId(null);
      await loadItems();
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Photo & Video Gallery
          </h1>
          <p className="mt-1 text-slate-600">
            Manage all photo and video gallery items
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingId(null);
            setUploadedUrl("");
            setDimensions(null);
            form.resetFields();
            setIsModalVisible(true);
          }}
          className="rounded-lg bg-green-600 px-4 py-2 text-white font-semibold hover:bg-green-700 transition"
        >
          + Add New Item
        </button>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <Table
          columns={columns}
          dataSource={items}
          loading={loading}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          scroll={{ x: 1200 }}
        />
      </div>

      <Modal
        title={editingId ? "Edit Item" : "Add New Item"}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => {
          setIsModalVisible(false);
          form.resetFields();
          setUploadedUrl("");
          setDimensions(null);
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
            <Input placeholder="Enter title" />
          </Form.Item>

          <Form.Item
            label="Description"
            name="description"
            rules={[
              { required: true, message: "Please enter a description" },
              { min: 10, message: "Description must be at least 10 characters" },
            ]}
          >
            <Input.TextArea rows={3} placeholder="Enter description" />
          </Form.Item>

          {dimensions && (
            <div className="rounded-lg bg-blue-50 p-3 mb-4 border border-blue-200">
              <p className="text-sm font-semibold text-blue-900">Media Dimensions</p>
              <p className="text-sm text-blue-700 mt-1">
                Width: <span className="font-bold">{dimensions.width}px</span> × Height:{" "}
                <span className="font-bold">{dimensions.height}px</span>
              </p>
            </div>
          )}

          <Form.Item
            label="Type"
            name="type"
            rules={[{ required: true, message: "Please select a type" }]}
          >
            <Select
              placeholder="Select type"
              options={[
                { label: "Photo", value: "PHOTO" },
                { label: "Video", value: "VIDEO" },
              ]}
            />
          </Form.Item>

          <Form.Item
            label="Upload File"
            name="url"
            rules={[
              { required: true, message: "Please upload a file" },
            ]}
          >
            <Upload
              name="file"
              maxCount={1}
              disabled={uploading}
              beforeUpload={handleUpload}
              accept="image/*,video/*"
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
                {uploading ? "Uploading..." : "Click to Upload Photo/Video"}
              </Button>
            </Upload>
            {uploadedUrl && (
              <div className="mt-3 p-3 rounded-lg bg-green-50 border border-green-200">
                <p className="text-sm text-green-700">
                  ✓ File uploaded: {uploadedUrl}
                </p>
                {dimensions && (
                  <p className="text-xs text-green-600 mt-2">
                    Dimensions: {dimensions.width}×{dimensions.height}px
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
