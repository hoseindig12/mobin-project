import { useState, useEffect } from "react";

// Heavy Process
function heavyCalc(item: any) {
  let sum = 0;
  for (let i = 0; i < 50_000_000; i++) {
    sum += i * item.value;
  }
  return sum;
}

// Child component
const ItemCard = ({ item, onSelect }: any) => {
  useEffect(() => {
    console.log("Rendering item:", item.id);
  }, []);

  return (
    <div
      onClick={() => onSelect(item.id)}
      style={{
        margin: 5,
        padding: 5,
        border: "1px solid black",
        cursor: "pointer",
      }}
    >
      {item.name} - Value: {item.value}
    </div>
  );
};

export default function App() {
  const [items, setItems] = useState<any>([
    { id: 1, name: "Apple", value: 10 },
    { id: 2, name: "Orange", value: 15 },
    { id: 3, name: "Banana", value: 8 },
  ]);

  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(count + 1);
  });

  const totalValue = items.reduce(
    (sum: any, item: any) => sum + heavyCalc(item),
    0,
  );

  const handleSelect = (id: any) => {
    console.log("Selected item with current count:", id);
  };

  const clonedItems = [...items];

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount((c) => c + 1)}>Increment Count</button>
      <h2>Total Value: {totalValue}</h2>
      {clonedItems.map((item, index) => (
        <ItemCard key={index} item={item} onSelect={handleSelect} />
      ))}
      <button
        onClick={() =>
          setItems([
            { id: 4, name: "Coconut", value: Math.floor(Math.random() * 100) },
            ...items,
          ])
        }
      >
        Add Coconut
      </button>
    </div>
  );
}
