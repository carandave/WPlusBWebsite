
import type { ReactNode } from "react";

export interface Column<T> {
    key: string;
    header: string;
    render: (row: T) => ReactNode;
    className?: string;
    headerClassName?: string;
}

interface DataTableProps<T> {
    columns: Column<T>[];
    data: T[];
    getRowKey: (row: T) => string | number;
    loading?: boolean;
    emptyMessage?: string;
}

export default function DataTable<T>({
    columns,
    data,
    getRowKey,
    loading = false,
    emptyMessage = "No records found.",
}: DataTableProps<T>) {
    return (
        <div className="w-full overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full border-collapse text-left text-sm">
                <thead>
                    <tr>
                        {columns.map((column) => (
                            <th
                                key={column.key}
                                className={`
                                    whitespace-nowrap bg-[#efefef]
                                    px-5 py-3 font-semibold text-[#1c2733]
                                    ${column.headerClassName || ""}
                                `}
                            >
                                {column.header}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {loading ? (
                        <tr>
                            <td
                                colSpan={columns.length}
                                className="px-5 py-10 text-center text-gray-500"
                            >
                                Loading...
                            </td>
                        </tr>
                    ) : data.length === 0 ? (
                        <tr>
                            <td
                                colSpan={columns.length}
                                className="px-5 py-10 text-center text-gray-500"
                            >
                                {emptyMessage}
                            </td>
                        </tr>
                    ) : (
                        data.map((row) => (
                            <tr
                                key={getRowKey(row)}
                                className="border-t border-gray-100 transition-colors hover:bg-gray-50"
                            >
                                {columns.map((column) => (
                                    <td
                                        key={column.key}
                                        className={`
                                            px-5 py-3.5 text-[#1c2733]
                                            ${column.className || ""}
                                        `}
                                    >
                                        {column.render(row)}
                                    </td>
                                ))}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
