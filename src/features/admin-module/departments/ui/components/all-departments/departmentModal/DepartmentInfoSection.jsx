const formatDate = (date) => {
  if (!date) return "N/A";
  return new Date(date).toLocaleDateString("en-IN");
};

const DepartmentInfoSection = ({ department }) => {
  const { description, createdAt, updatedAt } = department;

  const details = [
    { label: "Created At", value: formatDate(createdAt) },
    { label: "Last Updated", value: formatDate(updatedAt) },
  ];

  return (
    <section className="flex flex-col gap-3">
      <h3
        className="text-xs font-semibold uppercase tracking-wider"
        style={{ color: "var(--text-muted)" }}
      >
        Department Information
      </h3>

      <div
        className="rounded-xl border px-4 py-3.5 text-sm leading-relaxed"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-color)",
          color: "var(--text-secondary)",
        }}
      >
        {description || "No description provided."}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {details.map((item) => (
          <div
            key={item.label}
            className="min-w-0 rounded-xl border px-3.5 py-3"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-color)",
            }}
          >
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {item.label}
            </p>

            <p
              className="mt-1 text-sm font-semibold"
              style={{ color: "var(--text-primary)" }}
            >
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DepartmentInfoSection;
