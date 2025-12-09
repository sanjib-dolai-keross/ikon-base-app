export default function HealthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0d1117", // dark background
        color: "white",             // text color
        padding: "20px",
      }}
    >
      {children}
    </div>
  );
}
