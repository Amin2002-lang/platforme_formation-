"use client";

import { Download } from "lucide-react";

interface ExportButtonProps {
    data: any[];
    filename: string;
    label: string;
}

export default function ExportButton({ data, filename, label }: ExportButtonProps) {
    const exportToCSV = () => {
        if (!data || data.length === 0) return;

        // Flatten the data if needed (e.g. nested objects)
        const headers = Object.keys(data[0]);
        const csvRows = [];

        // Add headers
        csvRows.push(headers.join(','));

        // Add rows
        for (const row of data) {
            const values = headers.map(header => {
                const val = (row as any)[header];
                const escaped = ('' + val).replace(/"/g, '""');
                return `"${escaped}"`;
            });
            csvRows.push(values.join(','));
        }

        const csvString = csvRows.join('\n');
        const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `${filename}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <button
            onClick={exportToCSV}
            className="flex items-center space-x-2 bg-white border border-gray-200 px-4 py-2 hover:bg-gray-50 transition shadow-sm"
        >
            <Download className="h-4 w-4 text-[#1a2b4b]" />
            <span className="text-[10px] font-black uppercase tracking-widest text-[#1a2b4b]">
                {label}
            </span>
        </button>
    );
}
