export default function Loading() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F9FAFB",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
        fontFamily: "DM Sans, sans-serif",
      }}
    >
      <div
        style={{
          width: "48px",
          height: "48px",
          borderRadius: "14px",
          background: "#4173B0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="26" height="26" viewBox="0 0 40 40" fill="none">
          <path
            d="M4 30 Q10 6 18 12 Q26 18 34 4"
            stroke="#fff"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="4" cy="30" r="4" fill="#EDCE7A" />
          <circle cx="18" cy="12" r="4" fill="#EABCB5" />
          <circle cx="34" cy="4" r="4" fill="#fff" />
        </svg>
      </div>
      <span style={{ fontSize: "14px", color: "#7A8FA3" }}>Loading Ritzz…</span>
    </div>
  );
}
