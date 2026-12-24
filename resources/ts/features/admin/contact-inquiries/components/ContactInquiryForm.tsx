
import { useEffect, useState } from "react";
import { Save } from "lucide-react";

import Button from "../../../../components/ui/Button";
import Input from "../../../../components/ui/Input";

import type {
    ContactInquiry,
    ContactInquiryFormData,
    ContactInquiryStatus,
} from "../types/contactInquiryTypes";

interface ContactInquiryFormProps {
    inquiry?: ContactInquiry;
    onSubmit: (data: ContactInquiryFormData) => void;
    loading?: boolean;
}

const initialForm: ContactInquiryFormData = {
    full_name: "",
    company: "",
    email: "",
    consultation_arrangement: "",
    preferred_date: "",
    preferred_time: "",
    area_of_interest: "",
    concerns: "",
    status: "new",
    admin_notes: "",
};

const statusOptions: {
    value: ContactInquiryStatus;
    label: string;
}[] = [
    { value: "new", label: "New" },
    { value: "contacted", label: "Contacted" },
    { value: "scheduled", label: "Scheduled" },
    { value: "completed", label: "Completed" },
    { value: "cancelled", label: "Cancelled" },
];

const consultationOptions = [
    "Zoom Consultation",
    "Onsite Consultation",
];

const preferredTimeOptions = [
    "Morning",
    "Afternoon",
    "Flexible",
];

const areaOfInterestOptions = [
    "Family Governance",
    "Non-Governance",
    "Business Turnaround",
    "Online/Mobile Mentoring",
];

export default function ContactInquiryForm({
    inquiry,
    onSubmit,
    loading = false,
}: ContactInquiryFormProps) {
    const [form, setForm] =
        useState<ContactInquiryFormData>(initialForm);

    useEffect(() => {
        if (inquiry) {
            setForm({
                full_name: inquiry.full_name ?? "",
                company: inquiry.company ?? "",
                email: inquiry.email ?? "",
                consultation_arrangement:
                    inquiry.consultation_arrangement ?? "",
                preferred_date: inquiry.preferred_date ?? "",
                preferred_time: inquiry.preferred_time ?? "",
                area_of_interest: inquiry.area_of_interest ?? "",
                concerns: inquiry.concerns ?? "",
                status: inquiry.status ?? "new",
                admin_notes: inquiry.admin_notes ?? "",
            });
        } else {
            setForm(initialForm);
        }
    }, [inquiry]);

    const updateField = <K extends keyof ContactInquiryFormData>(
        field: K,
        value: ContactInquiryFormData[K]
    ) => {
        setForm((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmit(form);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            {/* Contact Information */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                    label="Full Name"
                    name="full_name"
                    value={form.full_name}
                    onChange={(e) =>
                        updateField("full_name", e.target.value)
                    }
                    placeholder="Enter your full name"
                    required
                />

                <Input
                    label="Family Business / Company"
                    name="company"
                    value={form.company}
                    onChange={(e) =>
                        updateField("company", e.target.value)
                    }
                    placeholder="Enter your family business / company"
                    required
                />
            </div>

            <Input
                label="Email Address"
                name="email"
                type="email"
                value={form.email}
                onChange={(e) =>
                    updateField("email", e.target.value)
                }
                placeholder="Enter your email address"
                required
            />

            {/* Consultation Arrangement */}
            <div>
                <label className="mb-2 block text-sm font-medium text-[#1c2733]">
                    Preferred Consultation Arrangement
                    <span className="text-red-500"> *</span>
                </label>

                <select
                    value={form.consultation_arrangement}
                    onChange={(e) =>
                        updateField(
                            "consultation_arrangement",
                            e.target.value
                        )
                    }
                    required
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-[#1c2733] outline-none transition focus:border-[#016884] focus:ring-2 focus:ring-[#016884]/10"
                >
                    <option value="" disabled>
                        Select consultation arrangement
                    </option>

                    {consultationOptions.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </select>
            </div>

            {/* Area of Interest */}
            <div>
                <label className="mb-2 block text-sm font-medium text-[#1c2733]">
                    Area of Interest
                    <span className="text-red-500"> *</span>
                </label>

                <select
                    value={form.area_of_interest}
                    onChange={(e) =>
                        updateField("area_of_interest", e.target.value)
                    }
                    required
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-[#1c2733] outline-none transition focus:border-[#016884] focus:ring-2 focus:ring-[#016884]/10"
                >
                    <option value="">
                        Select area of interest
                    </option>

                    {areaOfInterestOptions.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </select>
            </div>

            {/* Concerns */}
<div>
    <label className="mb-2 block text-sm font-medium text-[#1c2733]">
        Briefly Describe Your Concerns
        <span className="text-red-500"> *</span>
    </label>

    <textarea
        value={form.concerns}
        onChange={(e) =>
            updateField("concerns", e.target.value)
        }
        placeholder="Briefly describe your concerns or what you would like assistance with..."
        rows={4}
        required
        maxLength={10000}
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-[#1c2733] outline-none transition focus:border-[#016884] focus:ring-2 focus:ring-[#016884]/10"
    />
</div>

            <p className="text-xs text-gray-500">
                Your preferred schedule is subject to consultant
                availability and confirmation.
            </p>

            {/* Preferred Schedule */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
    label="Preferred Date"
    name="preferred_date"
    type="date"
    value={form.preferred_date}
    min={new Date().toLocaleDateString("en-CA")}
    onChange={(e) =>
        updateField("preferred_date", e.target.value)
    }
    required
/>

                <div>
                    <label className="mb-2 block text-sm font-medium text-[#1c2733]">
                        Preferred Time
                        <span className="text-red-500"> *</span>
                    </label>

                    <select
                        value={form.preferred_time}
                        onChange={(e) =>
                            updateField("preferred_time", e.target.value)
                        }
                        required
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-[#1c2733] outline-none transition focus:border-[#016884] focus:ring-2 focus:ring-[#016884]/10"
                    >
                        <option value="" disabled>
                            Select preferred time
                        </option>

                        {preferredTimeOptions.map((option) => (
                            <option key={option} value={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Internal Administration */}
            <div className="border-t border-gray-100 pt-5">
                <h3 className="mb-4 text-sm font-semibold text-[#016884]">
                    Internal Administration
                </h3>

                <div className="space-y-4">
                    {/* Status */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#1c2733]">
                            Inquiry Status
                        </label>

                        <select
                            value={form.status}
                            onChange={(e) =>
                                updateField(
                                    "status",
                                    e.target.value as ContactInquiryStatus
                                )
                            }
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-[#1c2733] outline-none transition focus:border-[#016884] focus:ring-2 focus:ring-[#016884]/10"
                        >
                            {statusOptions.map((option) => (
                                <option
                                    key={option.value}
                                    value={option.value}
                                >
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Admin Notes */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#1c2733]">
                            Admin Notes
                        </label>

                        <textarea
                            value={form.admin_notes}
                            onChange={(e) =>
                                updateField("admin_notes", e.target.value)
                            }
                            placeholder="Internal notes (not visible to the customer)"
                            rows={3}
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-[#1c2733] outline-none transition focus:border-[#016884] focus:ring-2 focus:ring-[#016884]/10"
                        />
                    </div>
                </div>
            </div>

            {/* Submit */}
            <div className="flex justify-end border-t border-gray-100 pt-4">
                <Button
                    type="submit"
                    loading={loading}
                    disabled={loading}
                >
                    <Save size={16} className="mr-2" />
                    Save Inquiry
                </Button>
            </div>
        </form>
    );
}
