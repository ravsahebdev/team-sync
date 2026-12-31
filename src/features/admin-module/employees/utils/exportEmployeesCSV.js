const sanitizeCsvCell = (value) => {
    const text = String(value ?? "");
    return /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
};

export const exportEmployeesCSV = (employees) => {
    const headers = [
        "Name",
        "Email",
        "Role",
        "Department",
        "Status",
    ];

    const rows = employees.map((employee) => [
        employee.name,
        employee.email,
        employee.role,
        employee.department,
        employee.status,
    ]);

    const csvContent = [
        headers,
        ...rows,
    ]
        .map((row, rowIndex) =>
            row
                .map((value) => {
                    const cell = rowIndex === 0 ? String(value ?? "") : sanitizeCsvCell(value);
                    return `"${cell.replace(/"/g, '""')}"`;
                })
                .join(",")
        )
        .join("\n");

    const blob = new Blob(
        ["\uFEFF" + csvContent],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "team-sync-employees.csv";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
};