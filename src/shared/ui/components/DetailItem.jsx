/* Reusable Information Card */
const DetailItem = ({ icon, label, value, tone }) => {
  const Icon = icon;

  return (
    <div
      className="rounded-xl border p-3 transition-colors"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-color)",
      }}
    >
      <div className="mb-2 flex items-center gap-2">
        <Icon size={17} style={{ color: "var(--modal-accent)" }} />

        <span
          className="text-xs text-left"
          style={{ color: "var(--text-secondary)" }}
        >
          {label}
        </span>
      </div>

      {tone ? (
        <span
          className="inline-block rounded-full px-2.5 py-1 text-xs font-semibold capitalize"
          style={{
            backgroundColor:
              tone === "positive"
                ? "var(--status-active-bg)"
                : "var(--status-inactive-bg)",
            color:
              tone === "positive"
                ? "var(--status-active-text)"
                : "var(--status-inactive-text)",
          }}
        >
          {value || "Unknown"}
        </span>
      ) : (
        <p
          className="w-full text-left wrap-break-word text-sm font-semibold capitalize"
          style={{ color: "var(--text-primary)" }}
        >
          {value || "N/A"}
        </p>
      )}
    </div>
  );
};

export default DetailItem;
