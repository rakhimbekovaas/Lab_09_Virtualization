import { useMemo } from "react";
import { generateItems } from "../utils/generateItems";

export function RegularList() {
  const items = useMemo(() => generateItems(10000), []);
  return (
    <div style={{ padding: '20px', borderTop: '2px solid red', marginTop: '50px' }}>
      <h2>Regular List (Slow Performance)</h2>
      {items.map(item => (
        <div key={item.id} style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
          {item.title}
        </div>
      ))}
    </div>
  );
}