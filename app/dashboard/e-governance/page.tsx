"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { Button, Upload, message, Progress } from "antd";
import type { UploadFile } from "antd";
import { TaxtInput } from "@/components/forms/inputfields/textinput";
import { TaxtAreaInput } from "@/components/forms/inputfields/textareainput";
import { MultiSelect } from "@/components/forms/inputfields/multiselect";
import { getAdminSessionAction } from "@/actions/admin-dashboard";
import {
  createEGovernanceAction,
  deleteEGovernanceAction,
  getEGovernanceForAdminAction,
  toggleEGovernanceStatusAction,
  updateEGovernanceAction,
  type EGovernanceInput,
} from "@/actions/e-governance";
import { EGovernanceCategory } from "@/app/generated/prisma/enums";

type EGovernanceItem = Awaited<
  ReturnType<typeof getEGovernanceForAdminAction>
>[number];

type AdminSession = {
  userId: number;
  name: string;
  mobileNumber: string;
  role: "SYSTEM" | "ADMIN" | "USER";
  loggedInAt: string;
};

type CreateFormValues = {
  category: EGovernanceCategory;
  title: string;
  description: string;
  name: string;
};

export default function EGovernanceManagementPage() {
  const router = useRouter();
  const [session, setSession] = useState<AdminSession | null>(null);
  const [items, setItems] = useState<EGovernanceItem[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [isMutatingId, setIsMutatingId] = useState<number | null>(null);
  const [responseMessage, setResponseMessage] = useState<string>("");
  const [responseError, setResponseError] = useState<string>("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [uploadedFile, setUploadedFile] = useState<UploadFile | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50 MB in bytes

  const formMethods = useForm<CreateFormValues>({
    defaultValues: {
      category: "ENVIRONMENT_PROTECTION",
      title: "",
      description: "",
      name: "",
    },
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [sessionData, itemsData] = await Promise.all([
          getAdminSessionAction(),
          getEGovernanceForAdminAction(),
        ]);

        setSession(sessionData);
        setItems(itemsData);
      } catch (e) {
        router.replace("/admin");
      } finally {
        setLoading(false);
      }
    };

    void loadData();
  }, [router]);

  const loadItems = async () => {
    const data = await getEGovernanceForAdminAction();
    setItems(data);
  };

  const resetForm = () => {
    setEditingId(null);
    formMethods.reset();
    setUploadedFile(null);
    setResponseMessage("");
    setResponseError("");
    setUploadProgress(0);
    setIsUploading(false);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  const validateAndSetFile = (file: UploadFile) => {
    if (file.size && file.size > MAX_FILE_SIZE) {
      message.error(
        `File size exceeds 50 MB limit. Your file is ${formatFileSize(file.size)}`,
      );
      return;
    }
    setUploadedFile(file);
  };

  const uploadFileViaAPI = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "File upload failed");
    }

    const result = await response.json();
    return result.data.filepath;
  };

  const beginEdit = (item: EGovernanceItem) => {
    setResponseMessage("");
    setResponseError("");
    setEditingId(item.id);
    formMethods.setValue("category", item.category);
    formMethods.setValue("title", item.title);
    formMethods.setValue("description", item.description);
    formMethods.setValue("name", item.name);
  };

  const onSubmit = async (values: CreateFormValues) => {
    if (!uploadedFile?.originFileObj && editingId === null) {
      message.error("Please upload a file");
      return;
    }

    setIsSaving(true);
    setResponseMessage("");
    setResponseError("");

    try {
      let filePath = "";

      // Upload file if a new file was selected
      if (uploadedFile?.originFileObj) {
        setIsUploading(true);
        setUploadProgress(0);

        // Simulate progress for larger files
        const fileSize = uploadedFile.originFileObj.size;
        const isLargeFile = fileSize > 5 * 1024 * 1024; // 5 MB threshold

        if (isLargeFile) {
          // Simulate progress updates
          const progressInterval = setInterval(() => {
            setUploadProgress((prev) => {
              const newProgress = prev + Math.random() * 30;
              return newProgress > 90 ? 90 : newProgress;
            });
          }, 200);

          try {
            filePath = await uploadFileViaAPI(uploadedFile.originFileObj);
            clearInterval(progressInterval);
            setUploadProgress(100);
            setTimeout(() => {
              setIsUploading(false);
              setUploadProgress(0);
            }, 500);
          } catch (err) {
            clearInterval(progressInterval);
            setIsUploading(false);
            setUploadProgress(0);
            message.error(
              err instanceof Error ? err.message : "File upload failed",
            );
            setResponseError(
              err instanceof Error ? err.message : "File upload failed",
            );
            return;
          }
        } else {
          try {
            filePath = await uploadFileViaAPI(uploadedFile.originFileObj);
            setIsUploading(false);
            setUploadProgress(0);
          } catch (err) {
            setIsUploading(false);
            setUploadProgress(0);
            message.error(
              err instanceof Error ? err.message : "File upload failed",
            );
            setResponseError(
              err instanceof Error ? err.message : "File upload failed",
            );
            return;
          }
        }
      }

      const payload: EGovernanceInput = {
        category: values.category,
        title: values.title,
        description: values.description,
        name: values.name,
        file:
          editingId === null
            ? filePath
            : filePath || (uploadedFile as any)?.name,
      };

      const result =
        editingId === null
          ? await createEGovernanceAction(payload)
          : await updateEGovernanceAction(editingId, payload);

      if (!result.success) {
        setResponseError(result.error ?? "Unable to save.");
        message.error(result.error ?? "Unable to save.");
        return;
      }

      const successMsg =
        editingId === null
          ? "E-Governance item created successfully."
          : "E-Governance item updated successfully.";
      setResponseMessage(successMsg);
      message.success(successMsg);
      resetForm();
      await loadItems();
    } catch (err) {
      setResponseError("Unable to save right now.");
      message.error("Unable to save right now.");
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    setResponseMessage("");
    setResponseError("");
    setIsMutatingId(id);

    try {
      const result = await deleteEGovernanceAction(id);

      if (!result.success) {
        setResponseError(result.error ?? "Unable to delete.");
        message.error(result.error ?? "Unable to delete.");
        return;
      }

      setResponseMessage(result.message ?? "Deleted successfully.");
      message.success(result.message ?? "Deleted successfully.");
      await loadItems();
    } catch {
      setResponseError("Unable to delete right now.");
      message.error("Unable to delete right now.");
    } finally {
      setIsMutatingId(null);
    }
  };

  const handleToggle = async (id: number, nextIsActive: boolean) => {
    setResponseMessage("");
    setResponseError("");
    setIsMutatingId(id);

    try {
      const result = await toggleEGovernanceStatusAction(id, nextIsActive);

      if (!result.success) {
        setResponseError(result.error ?? "Unable to update status.");
        message.error(result.error ?? "Unable to update status.");
        return;
      }

      setResponseMessage(result.message ?? "Status updated.");
      message.success(result.message ?? "Status updated.");
      await loadItems();
    } catch {
      setResponseError("Unable to update status right now.");
      message.error("Unable to update status right now.");
    } finally {
      setIsMutatingId(null);
    }
  };

  const categoryLabelMap: Record<EGovernanceCategory, string> = {
    ENVIRONMENT_PROTECTION: "Environment Protection",
    WATER_POLLUTION: "Water Pollution",
    AIR_POLLUTION: "Air Pollution",
    NOISE_POLLUTION: "Noise Pollution",
    HAZARDOUS_WASTE: "Hazardous Waste",
    MUNICIPAL_SOLID_WASTE: "Municipal Solid Waste",
    BIOMEDICAL_WASTE: "Biomedical Waste",
    PLASTIC_WASTE: "Plastic Waste",
    E_WASTE: "E-Waste",
    CONSTRUCTION_DEMOLITION_WASTE: "Construction & Demolition Waste",
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
        <h2 className="text-xl font-bold text-slate-900">
          Manage E-Governance
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Create and manage e-governance resources and information.
        </p>

        <FormProvider {...formMethods}>
          <form
            className="mt-5 grid gap-4 md:grid-cols-2"
            onSubmit={formMethods.handleSubmit(onSubmit)}
          >
            <div className="flex gap-4 col-span-2">
              <div className="flex-1">
                <MultiSelect<CreateFormValues>
                  name="category"
                  title="Category"
                  placeholder="Select category"
                  required
                  options={[
                    { label: "Environment Protection", value: "ENVIRONMENT_PROTECTION" },
                    { label: "Water Pollution", value: "WATER_POLLUTION" },
                    { label: "Air Pollution", value: "AIR_POLLUTION" },
                    { label: "Noise Pollution", value: "NOISE_POLLUTION" },
                    { label: "Hazardous Waste", value: "HAZARDOUS_WASTE" },
                    { label: "Municipal Solid Waste", value: "MUNICIPAL_SOLID_WASTE" },
                    { label: "Biomedical Waste", value: "BIOMEDICAL_WASTE" },
                    { label: "Plastic Waste", value: "PLASTIC_WASTE" },
                    { label: "E-Waste", value: "E_WASTE" },
                    { label: "Construction & Demolition Waste", value: "CONSTRUCTION_DEMOLITION_WASTE" },
                  ]}
                />
              </div>
              <div className="flex-1">
                <TaxtInput<CreateFormValues>
                  name="name"
                  title="Name"
                  placeholder="Enter name"
                  required
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <TaxtInput<CreateFormValues>
                name="title"
                title="Title"
                placeholder="Enter title"
                required
              />
            </div>

            <div className="md:col-span-2">
              <TaxtAreaInput<CreateFormValues>
                name="description"
                title="Description"
                placeholder="Enter description"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                File{" "}
                {editingId === null && <span className="text-red-600">*</span>}
              </label>
              <Upload
                maxCount={1}
                fileList={uploadedFile ? [uploadedFile] : []}
                onChange={({ fileList }) => {
                  const file = fileList[0];
                  if (file) {
                    validateAndSetFile(file);
                  } else {
                    setUploadedFile(null);
                  }
                }}
                beforeUpload={() => false}
              >
                <Button disabled={isUploading}>Select File</Button>
              </Upload>
              {uploadedFile?.size && (
                <p className="text-xs text-slate-600 mt-1">
                  File size: {formatFileSize(uploadedFile.size)}
                </p>
              )}
              {editingId === null && !uploadedFile && (
                <p className="text-xs text-red-600 mt-1">
                  File is required for new items (Max 50 MB)
                </p>
              )}
              {isUploading && uploadProgress > 0 && (
                <div className="mt-3">
                  <Progress
                    percent={Math.round(uploadProgress)}
                    status={uploadProgress === 100 ? "success" : "active"}
                    strokeColor={{
                      "0%": "#84cc16",
                      "100%": "#22c55e",
                    }}
                  />
                  <p className="text-xs text-slate-600 mt-1">
                    Uploading {Math.round(uploadProgress)}%
                  </p>
                </div>
              )}
            </div>

            <div className="md:col-span-2">
              <div className="flex flex-wrap gap-3">
                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  loading={isSaving || isUploading}
                  disabled={
                    (editingId === null && !uploadedFile) || isUploading
                  }
                >
                  {isUploading
                    ? "Uploading..."
                    : isSaving
                      ? "Saving..."
                      : editingId === null
                        ? "Upload & Create"
                        : "Update"}
                </Button>
                {editingId !== null && (
                  <Button
                    size="large"
                    onClick={() => resetForm()}
                    disabled={isSaving || isUploading}
                  >
                    Cancel Edit
                  </Button>
                )}
              </div>
            </div>
          </form>
        </FormProvider>

        {responseError && (
          <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {responseError}
          </p>
        )}
        {responseMessage && (
          <p className="mt-4 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
            {responseMessage}
          </p>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
        <h3 className="text-lg font-bold text-slate-900">
          E-Governance List
        </h3>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500">
                <th className="px-2 py-2 font-semibold">Category</th>
                <th className="px-2 py-2 font-semibold">Title</th>
                <th className="px-2 py-2 font-semibold">Name</th>
                <th className="px-2 py-2 font-semibold">File</th>
                <th className="px-2 py-2 font-semibold">Status</th>
                <th className="px-2 py-2 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-slate-100 align-top"
                >
                  <td className="px-2 py-2 text-slate-700">
                    {categoryLabelMap[item.category]}
                  </td>
                  <td className="px-2 py-2 text-slate-800">
                    <p className="font-semibold">{item.title}</p>
                    <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                      {item.description}
                    </p>
                  </td>
                  <td className="px-2 py-2 text-slate-700">{item.name}</td>
                  <td className="px-2 py-2 text-slate-700">
                    <a
                      href={item.file}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      Download
                    </a>
                  </td>
                  <td className="px-2 py-2 text-slate-700">
                    {item.isActive ? "Active" : "Inactive"}
                  </td>
                  <td className="px-2 py-2">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => beginEdit(item)}
                        disabled={isMutatingId === item.id}
                        className="rounded border border-amber-200 bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700 hover:bg-amber-100 disabled:opacity-60"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggle(item.id, !item.isActive)}
                        disabled={isMutatingId === item.id}
                        className="rounded border border-slate-300 px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-60"
                      >
                        {item.isActive ? "Deactivate" : "Activate"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        disabled={isMutatingId === item.id}
                        className="rounded border border-red-200 bg-red-50 px-2 py-1 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-60"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {items.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-2 py-6 text-center text-slate-500"
                  >
                    No e-governance items created yet.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
