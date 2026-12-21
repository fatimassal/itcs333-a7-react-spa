export default function ItemDetail({ item, onBack }) {
  if (!item) return null;

  return (
    <section className="detail-card">
      <h2>Item Details</h2>
      <h3>{item.name}</h3>
      <p>Price: ${Number(item.price).toFixed(2)}</p>
      <p>Item ID: {item.id}</p>
      <button onClick={onBack}>Back to Items</button>
    </section>
  );
}