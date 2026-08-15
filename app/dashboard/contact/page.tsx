"use client";

import { useEffect, useState, useTransition } from "react";
import {
  getOfficeContactsAction,
  createOfficeContactAction,
  updateOfficeContactAction,
  deleteOfficeContactAction,
  toggleOfficeContactStatusAction,
} from "@/actions/office-contact";
import { Button, Input, Select, Switch, Table, Space, Modal, Form, message } from "antd";
import { EditOutlined, DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import { OfficeType } from "@/app/generated/prisma/enums";

type OfficeContact = {
  id: number;
  type: OfficeType;
  address: string;
  phone: string;
  fax: string;
  chairmanEmail: string;
  memberEmail: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export default function ContactManagementPage() {
  const [contacts, setContacts] = useState<OfficeContact[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isPending, startTransition] = useTransition();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form] = Form.useForm();

  const officeTypes: OfficeType[] = ["HEAD_OFFICE", "REGIONAL_OFFICE", "LABORATORY"];

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = () => {
    startTransition(async () => {
      setIsLoading(true);
      const result = await getOfficeContactsAction();
      if (result.success) {
        setContacts(result.data || []);
      } else {
        message.error(result.error || "Failed to load contacts");
      }
      setIsLoading(false);
    });
  };

  const handleOpenModal = (contact?: OfficeContact) => {
    if (contact) {
      setEditingId(contact.id);
      form.setFieldsValue({
        type: contact.type,
        address: contact.address,
        phone: contact.phone,
        fax: contact.fax,
        chairmanEmail: contact.chairmanEmail,
        memberEmail: contact.memberEmail,
      });
    } else {
      setEditingId(null);
      form.resetFields();
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    form.resetFields();
  };

  const handleSubmit = async (values: any) => {
    startTransition(async () => {
      try {
        const data = {
          type: values.type as OfficeType,
          address: values.address,
          phone: values.phone,
          fax: values.fax,
          chairmanEmail: values.chairmanEmail,
          memberEmail: values.memberEmail,
        };

        let result;
        if (editingId) {
          result = await updateOfficeContactAction(editingId, data);
          if (result.success) {
            message.success("Contact updated successfully");
          } else {
            message.error(result.error || "Failed to update contact");
          }
        } else {
          result = await createOfficeContactAction(data);
          if (result.success) {
            message.success("Contact created successfully");
          } else {
            message.error(result.error || "Failed to create contact");
          }
        }

        if (result.success) {
          handleCloseModal();
          loadContacts();
        }
      } catch (error) {
        message.error("An error occurred");
        console.error(error);
      }
    });
  };

  const handleDelete = (id: number) => {
    Modal.confirm({
      title: "Delete Contact",
      content: "Are you sure you want to delete this contact?",
      okText: "Delete",
      cancelText: "Cancel",
      okButtonProps: { danger: true },
      onOk: async () => {
        startTransition(async () => {
          const result = await deleteOfficeContactAction(id);
          if (result.success) {
            message.success("Contact deleted successfully");
            loadContacts();
          } else {
            message.error(result.error || "Failed to delete contact");
          }
        });
      },
    });
  };

  const handleToggleStatus = (id: number) => {
    startTransition(async () => {
      const result = await toggleOfficeContactStatusAction(id);
      if (result.success) {
        message.success("Status updated successfully");
        loadContacts();
      } else {
        message.error(result.error || "Failed to update status");
      }
    });
  };

  const columns = [
    {
      title: "Office Type",
      dataIndex: "type",
      key: "type",
      render: (type: OfficeType) => {
        const labels: Record<OfficeType, string> = {
          HEAD_OFFICE: "Head Office",
          REGIONAL_OFFICE: "Regional Office",
          LABORATORY: "Laboratory",
        };
        return labels[type];
      },
    },
    {
      title: "Address",
      dataIndex: "address",
      key: "address",
      ellipsis: true,
      width: 250,
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "Fax",
      dataIndex: "fax",
      key: "fax",
    },
    {
      title: "Chairman Email",
      dataIndex: "chairmanEmail",
      key: "chairmanEmail",
      ellipsis: true,
    },
    {
      title: "Member Email",
      dataIndex: "memberEmail",
      key: "memberEmail",
      ellipsis: true,
    },
    {
      title: "Active",
      dataIndex: "isActive",
      key: "isActive",
      render: (isActive: boolean, record: OfficeContact) => (
        <Switch
          checked={isActive}
          onChange={() => handleToggleStatus(record.id)}
          loading={isPending}
        />
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: OfficeContact) => (
        <Space>
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleOpenModal(record)}
            loading={isPending}
          >
            Edit
          </Button>
          <Button
            type="primary"
            danger
            size="small"
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
            loading={isPending}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Office Contacts</h1>
          <p className="text-sm text-slate-600">
            Manage office contact information for different office types
          </p>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          size="large"
          onClick={() => handleOpenModal()}
          loading={isPending}
        >
          Add New Contact
        </Button>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
        <Table
          columns={columns}
          dataSource={contacts}
          rowKey="id"
          loading={isLoading || isPending}
          pagination={{ pageSize: 10 }}
          scroll={{ x: 1200 }}
        />
      </div>

      <Modal
        title={editingId ? "Edit Contact" : "Add New Contact"}
        open={isModalOpen}
        onCancel={handleCloseModal}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          className="mt-6"
        >
          <Form.Item
            name="type"
            label="Office Type"
            rules={[{ required: true, message: "Please select office type" }]}
          >
            <Select placeholder="Select office type">
              {officeTypes.map((type) => {
                const labels: Record<OfficeType, string> = {
                  HEAD_OFFICE: "Head Office",
                  REGIONAL_OFFICE: "Regional Office",
                  LABORATORY: "Laboratory",
                };
                return (
                  <Select.Option key={type} value={type}>
                    {labels[type]}
                  </Select.Option>
                );
              })}
            </Select>
          </Form.Item>

          <Form.Item
            name="address"
            label="Address"
            rules={[{ required: true, message: "Please enter address" }]}
          >
            <Input.TextArea
              rows={3}
              placeholder="Enter office address"
            />
          </Form.Item>

          <Form.Item
            name="phone"
            label="Phone"
            rules={[{ required: true, message: "Please enter phone number" }]}
          >
            <Input placeholder="Enter phone number" />
          </Form.Item>

          <Form.Item
            name="fax"
            label="Fax"
            rules={[{ required: true, message: "Please enter fax number" }]}
          >
            <Input placeholder="Enter fax number" />
          </Form.Item>

          <Form.Item
            name="chairmanEmail"
            label="Chairman Email"
            rules={[
              { required: true, message: "Please enter chairman email" },
              { type: "email", message: "Please enter valid email" },
            ]}
          >
            <Input placeholder="Enter chairman email" />
          </Form.Item>

          <Form.Item
            name="memberEmail"
            label="Member Email"
            rules={[
              { required: true, message: "Please enter member email" },
              { type: "email", message: "Please enter valid email" },
            ]}
          >
            <Input placeholder="Enter member email" />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button htmlType="submit" type="primary" loading={isPending}>
                {editingId ? "Update" : "Create"} Contact
              </Button>
              <Button onClick={handleCloseModal}>Cancel</Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
