export default function ItemList({ items, onSelect }) {
  return (
    <section className="items-section">
      <h2>Available Items</h2>

      {items.length === 0 ? (
        <p>No items available.</p>
      ) : (
        <div className="items-list">
          {items.map((item) => (
            <button
              className="item-card"
              key={item.id}
              onClick={() => onSelect(item)}
            >
              <span>{item.name}</span>
              <span>${Number(item.price).toFixed(2)}</span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}