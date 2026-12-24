
import { useEffect, useMemo, useState } from "react";
import {
    Eye,
    Pencil,
    Plus,
    ShieldCheck,
    Trash2,
    Users as UsersIcon,
} from "lucide-react";
import toast from "react-hot-toast";

import PageHeader from "../../components/shared/PageHeader";
import SearchInput from "../../components/shared/SearchInput";
import DataTable, {
    type Column,
} from "../../components/shared/DataTable";
import Pagination from "../../components/ui/Pagination";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import ConfirmDialog from "../../components/ui/ConfirmDialog";

import { useModal } from "../../context/ModalContext";

import {
    useCreateUser,
    useDeleteUser,
    useUpdateUser,
    useUsers,
} from "../../features/admin/users/hooks/useUsers";

import UserModal from "../../features/admin/users/components/UserModal";
import UserViewModal from "../../features/admin/users/components/UserViewModal";

import type {
    User,
    UserFilters,
    UserFormData,
    UserRole,
} from "../../features/admin/users/types/userTypes";

import { useAuth } from "../../context/AuthContext";

export default function Users() {
    const { user: currentUser } = useAuth();

    const { isOpen, openModal, closeModal } = useModal();

    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState<UserRole | "">("");
    const [statusFilter, setStatusFilter] = useState<
        "active" | "inactive" | ""
    >("");

    const [page, setPage] = useState(1);

    const [selectedUser, setSelectedUser] = useState<User | undefined>();
    const [viewUser, setViewUser] = useState<User | null>(null);
    const [userToDelete, setUserToDelete] = useState<User | null>(null);

    // Search debounce
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
            setPage(1);
        }, 400);

        return () => clearTimeout(timer);
    }, [search]);

    const filters: UserFilters = {
        search: debouncedSearch || undefined,
        role: roleFilter || undefined,
        is_active:
            statusFilter === "active"
                ? true
                : statusFilter === "inactive"
                    ? false
                    : undefined,
        page,
        per_page: 10,
    };

    // Queries
    const { data, isLoading, isFetching } = useUsers(filters);

    // Mutations
    const createMutation = useCreateUser();
    const updateMutation = useUpdateUser();
    const deleteMutation = useDeleteUser();

    const isSaving =
        createMutation.isPending || updateMutation.isPending;

    const users = data?.data ?? [];
    const meta = data?.meta;

    const handleCreate = () => {
        setSelectedUser(undefined);
        openModal();
    };

    const handleEdit = (user: User) => {
        setSelectedUser(user);
        openModal();
    };

    const handleCloseModal = () => {
        closeModal();
        setSelectedUser(undefined);
    };

    const handleSubmit = (formData: UserFormData) => {
        if (selectedUser) {
            updateMutation.mutate(
                {
                    id: selectedUser.id,
                    data: formData,
                },
                {
                    onSuccess: (response) => {
                        toast.success(
                            response.message ||
                                "Administrator updated successfully."
                        );
                        handleCloseModal();
                    },
                    onError: (error: any) => {
                        const message =
                            error.response?.data?.message ||
                            "Failed to update administrator.";

                        toast.error(message);
                    },
                }
            );
        } else {
            createMutation.mutate(formData, {
                onSuccess: (response) => {
                    toast.success(
                        response.message ||
                            "Administrator created successfully."
                    );
                    handleCloseModal();
                },
                onError: (error: any) => {
                    const message =
                        error.response?.data?.message ||
                        "Failed to create administrator.";

                    toast.error(message);
                },
            });
        }
    };

    const handleDelete = () => {
        if (!userToDelete) return;

        deleteMutation.mutate(userToDelete.id, {
            onSuccess: (response) => {
                toast.success(
                    response.message ||
                        "Administrator deleted successfully."
                );
                setUserToDelete(null);
            },
            onError: (error: any) => {
                const message =
                    error.response?.data?.message ||
                    "Failed to delete administrator.";

                toast.error(message);
            },
        });
    };

    const columns = useMemo<Column<User>[]>(
        () => [
            {
                key: "name",
                header: "Administrator",
                render: (user) => (
                    <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#016884]/10 text-sm font-semibold text-[#016884]">
                            {user.name.charAt(0).toUpperCase()}
                        </div>

                        <div className="min-w-0">
                            <p className="truncate font-medium text-[#1c2733]">
                                {user.name}
                                {user.id === currentUser?.id && (
                                    <span className="ml-2 text-xs font-normal text-gray-400">
                                        (You)
                                    </span>
                                )}
                            </p>

                            <p className="truncate text-xs text-gray-500">
                                {user.email}
                            </p>
                        </div>
                    </div>
                ),
            },
            {
                key: "role",
                header: "Role",
                render: (user) => (
                    <Badge
                        variant={
                            user.role === "super_admin"
                                ? "info"
                                : "default"
                        }
                    >
                        {user.role === "super_admin"
                            ? "Super Admin"
                            : "Admin"}
                    </Badge>
                ),
            },
            {
                key: "is_active",
                header: "Status",
                render: (user) => (
                    <Badge
                        variant={
                            user.is_active ? "success" : "danger"
                        }
                    >
                        {user.is_active ? "Active" : "Inactive"}
                    </Badge>
                ),
            },
            {
                key: "created_at",
                header: "Date Created",
                render: (user) => (
                    <span className="text-sm text-gray-600">
                        {new Date(user.created_at).toLocaleDateString(
                            "en-PH",
                            {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                            }
                        )}
                    </span>
                ),
            },
            {
                key: "actions",
                header: "Actions",
                className: "text-right",
                headerClassName: "text-right",
                render: (user) => (
                    <div className="flex items-center justify-end gap-1">
                        <button
                            type="button"
                            onClick={() => setViewUser(user)}
                            title="View administrator"
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-[#016884]"
                        >
                            <Eye size={17} />
                        </button>

                        <button
                            type="button"
                            onClick={() => handleEdit(user)}
                            title="Edit administrator"
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-[#016884]"
                        >
                            <Pencil size={17} />
                        </button>

                    </div>
                ),
            },
        ],
        [currentUser?.id]
    );

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <PageHeader
                title="Users"
                description="Manage administrator accounts and their access to the CMS."
            >
                <Button onClick={handleCreate}>
                    <Plus size={18} className="mr-2" />
                    Add Administrator
                </Button>
            </PageHeader>

            {/* Summary */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-gray-200 bg-white p-4">
                    <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-[#016884]/10 p-3 text-[#016884]">
                            <UsersIcon size={20} />
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">
                                Total Administrators
                            </p>
                            <p className="text-xl font-semibold text-[#1c2733]">
                                {meta?.total ?? 0}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-4">
                    <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                            <ShieldCheck size={20} />
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">
                                Your Account
                            </p>
                            <p className="text-xl font-semibold text-[#1c2733]">
                                {currentUser?.role === "super_admin"
                                    ? "Super Admin"
                                    : "Admin"}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex-1">
                    <SearchInput
                        value={search}
                        onChange={setSearch}
                        placeholder="Search by name or email..."
                    />
                </div>

                <select
                    value={roleFilter}
                    onChange={(e) => {
                        setRoleFilter(e.target.value as UserRole | "");
                        setPage(1);
                    }}
                    className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-[#1c2733] outline-none focus:border-[#016884]"
                >
                    <option value="">All Roles</option>
                    <option value="admin">Admin</option>
                    <option value="super_admin">Super Admin</option>
                </select>

                <select
                    value={statusFilter}
                    onChange={(e) => {
                        setStatusFilter(
                            e.target.value as "active" | "inactive" | ""
                        );
                        setPage(1);
                    }}
                    className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-[#1c2733] outline-none focus:border-[#016884]"
                >
                    <option value="">All Statuses</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>
            </div>

            {/* Table */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                <DataTable<User>
                    columns={columns}
                    data={users}
                    getRowKey={(user) => user.id}
                    loading={isLoading || isFetching}
                    emptyMessage="No administrator accounts found."
                />
            </div>

            {/* Pagination */}
            {meta && meta.last_page > 1 && (
                <Pagination
                    currentPage={meta.current_page}
                    lastPage={meta.last_page}
                    onPageChange={setPage}
                />
            )}

            {/* Create / Edit Modal */}
            <UserModal
                isOpen={isOpen}
                onClose={handleCloseModal}
                user={selectedUser}
                onSubmit={handleSubmit}
                loading={isSaving}
            />

            {/* View Modal */}
            <UserViewModal
                isOpen={!!viewUser}
                onClose={() => setViewUser(null)}
                user={viewUser}
            />

            {/* Delete Confirmation */}
            <ConfirmDialog
                isOpen={!!userToDelete}
                onClose={() => setUserToDelete(null)}
                onConfirm={handleDelete}
                title="Delete Administrator"
                message={`Are you sure you want to delete "${userToDelete?.name}"? This account will no longer be able to access the CMS.`}
                loading={deleteMutation.isPending}
            />
        </div>
    );
}
