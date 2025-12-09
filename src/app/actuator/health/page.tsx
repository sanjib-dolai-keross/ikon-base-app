export default async function Health() {
  let healthy = false;
  let error: string | null = null;

  try {
    const response = await fetch(
      `${process.env.NEXT_BASE_PATH}/api/actuator-health`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      error = `API returned ${response.status}`;
    } else {
      const data = await response.json();
      healthy = data.healthy;
    }
  } catch (err) {
    error = "Unable to reach health service";
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0d1117",
        color: "#e6edf3",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div
        style={{
          background: "#161b22",
          padding: "32px 40px",
          borderRadius: "12px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
          minWidth: "340px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "24px", marginBottom: "16px" }}>
          System Health Status
        </h1>

        {!error ? (
          <div
            style={{
              display: "inline-block",
              padding: "8px 20px",
              borderRadius: "999px",
              fontWeight: 600,
              background: healthy ? "#16a34a" : "#dc2626",
              color: "#ffffff",
            }}
          >
            {healthy ? "Healthy" : "Unhealthy"}
          </div>
        ) : (
          <div
            style={{
              marginTop: "12px",
              padding: "12px 16px",
              borderRadius: "8px",
              background: "#7f1d1d",
              color: "#ffffff",
              fontWeight: 500,
            }}
          >
            {error}
          </div>
        )}

        <p style={{ marginTop: "24px", fontSize: "12px", color: "#9ca3af" }}>
          Last checked: {new Date().toLocaleString()}
        </p>
      </div>
    </div>
  );
}
