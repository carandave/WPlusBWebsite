import { useEffect, useMemo, useState } from "react";
import { CalendarDays, Eye, MapPin, Pencil, Plus } from "lucide-react";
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

import EventModal from "../../features/admin/events/components/EventModal";
import EventViewModal from "../../features/admin/events/components/EventViewModal";

import {
    useEvents,
    useCreateEvent,
    useUpdateEvent,
    useDeleteEvent,
} from "../../features/admin/events/hooks/useEvent";

import type {
    Event,
    EventFormData,
} from "../../features/admin/events/types/eventTypes";

import { useModal } from "../../context/ModalContext";

export default function Events() {
    const { isOpen, openModal, closeModal } = useModal();

    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [page, setPage] = useState(1);

    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
    const [eventToView, setEventToView] = useState<Event | null>(null);
    const [eventToDelete, setEventToDelete] = useState<Event | null>(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
            setPage(1);
        }, 400);

        return () => clearTimeout(timer);
    }, [search]);

    const { data, isLoading } = useEvents({
        search: debouncedSearch,
        page,
        per_page: 10,
    });

    const createMutation = useCreateEvent();
    const updateMutation = useUpdateEvent();
    const deleteMutation = useDeleteEvent();

    const events: Event[] = data?.data ?? [];
    const pagination = data?.meta;

    const isSaving =
        createMutation.isPending || updateMutation.isPending;

    const handleCreate = () => {
        setSelectedEvent(null);
        openModal();
    };

    const handleEdit = (event: Event) => {
        setSelectedEvent(event);
        openModal();
    };

    const handleView = (event: Event) => {
        setEventToView(event);
    };

    const handleCloseModal = () => {
        closeModal();
        setSelectedEvent(null);
    };

    const handleSubmit = (formData: EventFormData) => {
        if (selectedEvent) {
            updateMutation.mutate(
                {
                    id: selectedEvent.id,
                    data: formData,
                },
                {
                    onSuccess: () => {
                        toast.success("Event updated successfully.");
                        handleCloseModal();
                    },
                    onError: () => {
                        toast.error("Failed to update event.");
                    },
                }
            );
        } else {
            createMutation.mutate(formData, {
                onSuccess: () => {
                    toast.success("Event created successfully.");
                    handleCloseModal();
                },
                onError: () => {
                    toast.error("Failed to create event.");
                },
            });
        }
    };

    const handleDelete = () => {
        if (!eventToDelete) return;

        deleteMutation.mutate(eventToDelete.id, {
            onSuccess: () => {
                toast.success("Event deleted successfully.");
                setEventToDelete(null);
            },
            onError: () => {
                toast.error("Failed to delete event.");
            },
        });
    };

    const columns: Column<Event>[] = useMemo(
    () => [
        {
            key: "event",
            header: "Event",
            render: (event: Event) => (
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#f4f6f8]">
                        {event.featured_image_url ? (
                            <img
                                src={event.featured_image_url}
                                alt={event.title}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <CalendarDays
                                size={20}
                                className="text-[#8492a0]"
                            />
                        )}
                    </div>

                    <div className="min-w-0">
                        <p className="truncate font-medium text-[#263b4a]">
                            {event.title}
                        </p>
                        <p className="truncate text-xs text-[#8492a0]">
                            {event.slug}
                        </p>
                    </div>
                </div>
            ),
        },
        {
            key: "location",
            header: "Location",
            render: (event: Event) => (
                <div className="flex items-center gap-2 text-sm text-[#64748b]">
                    <MapPin size={14} />
                    <span>{event.location || "Not specified"}</span>
                </div>
            ),
        },
        {
            key: "schedule",
            header: "Schedule",
            render: (event: Event) => (
                <div className="text-sm text-[#64748b]">
                    {event.start_date
                        ? new Date(
                              event.start_date.replace(" ", "T")
                          ).toLocaleDateString("en-PH", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                          })
                        : "Not scheduled"}
                </div>
            ),
        },
        {
            key: "status",
            header: "Status",
            render: (event: Event) => (
                <Badge
                    variant={
                        event.status === "published"
                            ? "success"
                            : "default"
                    }
                >
                    {event.status === "published" ? "Published" : "Draft"}
                </Badge>
            ),
        },
        {
            key: "actions",
            header: "Actions",
            render: (event: Event) => (
                <div className="flex items-center gap-1">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleView(event)}
                        title="View event"
                    >
                        <Eye size={16} />
                    </Button>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(event)}
                        title="Edit event"
                    >
                        <Pencil size={16} />
                    </Button>
                </div>
            ),
        },
    ],
    []
);

    return (
        <div className="space-y-6">
            <PageHeader title="Events" description="Manage your organization's events.">
    <Button onClick={handleCreate}>
        <Plus size={16} />
        Add Event
    </Button>
</PageHeader>

            <div className="rounded-xl border border-[#e9edf1] bg-white p-5">
                <div className="mb-5">
                    <SearchInput
                        value={search}
                        onChange={setSearch}
                        placeholder="Search events..."
                    />
                </div>

                <DataTable<Event>
    columns={columns}
    data={events}
    getRowKey={(event) => event.id}
    loading={isLoading}
    emptyMessage="No events found."
/>

                {pagination && (
                    <div className="mt-5">
                        <Pagination
                            currentPage={pagination.current_page}
                            lastPage={pagination.last_page}
                            onPageChange={setPage}
                        />
                    </div>
                )}
            </div>

            <EventModal
                isOpen={isOpen}
                onClose={handleCloseModal}
                event={selectedEvent}
                onSubmit={handleSubmit}
                isLoading={isSaving}
            />

            <EventViewModal
                isOpen={!!eventToView}
                onClose={() => setEventToView(null)}
                event={eventToView}
            />

            <ConfirmDialog
    isOpen={!!eventToDelete}
    onClose={() => setEventToDelete(null)}
    onConfirm={handleDelete}
    title="Delete Event"
    message={`Are you sure you want to delete "${eventToDelete?.title}"?`}
    loading={deleteMutation.isPending}
/>
        </div>
    );
}