import React, { useState, useMemo } from "react";
import { generateItems } from "../utils/generateItems";

const ITEM_HEIGHT = 90;
const WINDOW_HEIGHT = 500;
const BUFFER = 5;

const VirtualList: React.FC = () => {
  const [filter, setFilter] = useState("");
  const [scrollTop, setScrollTop] = useState(0);
  
  const items = useMemo(() => generateItems(10000), []);

  const filteredItems = useMemo(() => {
    const search = filter.toLowerCase().trim();
    return items.filter(item => 
      item.title.toLowerCase().includes(search) ||
      item.category.toLowerCase().includes(search)
    );
  }, [items, filter]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  };

  const startIndex = Math.max(0, Math.floor(scrollTop / ITEM_HEIGHT) - BUFFER);
  const endIndex = Math.min(
    filteredItems.length - 1,
    Math.floor((scrollTop + WINDOW_HEIGHT) / ITEM_HEIGHT) + BUFFER
  );

  const visibleItems = useMemo(() => {
    return filteredItems.slice(startIndex, endIndex + 1).map((item, index) => ({
      ...item,
      offsetTop: (startIndex + index) * ITEM_HEIGHT,
    }));
  }, [filteredItems, startIndex, endIndex]);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', color: '#333' }}>
      <h1 style={{ borderBottom: '2px solid #007bff', paddingBottom: '10px' }}>
        Lab 09: Virtualization
      </h1>
      
      <div style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="Поиск по 10,000 элементам..." 
          value={filter} 
          onChange={(e) => { setFilter(e.target.value); setScrollTop(0); }}
          style={{ 
            padding: '12px', 
            width: '350px', 
            borderRadius: '6px', 
            border: '1px solid #ccc',
            fontSize: '16px' 
          }}
        />
        <p style={{ color: '#666' }}>Найдено: <strong>{filteredItems.length}</strong></p>
      </div>

      <div 
        onScroll={handleScroll}
        style={{ 
          height: WINDOW_HEIGHT, 
          overflowY: 'auto', 
          width: '600px', 
          border: '1px solid #ddd', 
          position: 'relative',
          backgroundColor: '#fff',
          borderRadius: '8px'
        }}
      >
        <div style={{ height: filteredItems.length * ITEM_HEIGHT, width: '100%' }} />
        
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%' }}>
          {visibleItems.map((item) => (
            <div 
              key={item.id} 
              style={{ 
                position: 'absolute',
                top: 0,
                transform: `translateY(${item.offsetTop}px)`,
                height: ITEM_HEIGHT, 
                width: '100%',
                padding: '15px', 
                borderBottom: '1px solid #eee', 
                boxSizing: 'border-box' 
              }}
            >
              <div style={{ fontWeight: 'bold', color: '#007bff' }}>{item.title}</div>
              <div style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase' }}>
                {item.category}
              </div>
              <div style={{ 
                fontSize: '14px', 
                color: '#555', 
                marginTop: '4px', 
                whiteSpace: 'nowrap', 
                overflow: 'hidden', 
                textOverflow: 'ellipsis' 
              }}>
                {item.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VirtualList;