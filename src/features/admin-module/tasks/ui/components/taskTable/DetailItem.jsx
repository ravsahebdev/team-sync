const DetailItem = ({ icon: Icon, label, value }) => {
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

      <p
        className="w-full text-left wrap-break-word text-sm font-semibold capitalize"
        style={{ color: "var(--text-primary)" }}
      >
        {value || "N/A"}  
      </p>
    </div>
  );
};

export default DetailItem;
