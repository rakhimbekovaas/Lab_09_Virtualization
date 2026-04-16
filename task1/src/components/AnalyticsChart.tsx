export function AnalyticsChart({ items }: { items: string[] }) {
  console.log("AnalyticsChart render");
  return (
    <div style={{ border: "1px solid #ccc", margin: "10px 0", padding: "10px" }}>
      <h3>Analytics</h3>
      <p>Items count: {items.length}</p>
    </div>
  );
}