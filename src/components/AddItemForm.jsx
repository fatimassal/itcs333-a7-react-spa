import { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    const cleanName = name.trim();
    if (!cleanName) return;

    const success = await onAdd({
      name: cleanName,
      price: Number(price) || 0
    });

    if (success) {
      setName('');
      setPrice('');
    }
  }

  return (
    <section className="form-card">
      <h2>Add New Item</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="item-name">Item Name</label>
        <input
          id="item-name"
          type="text"
          placeholder="Enter item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label htmlFor="item-price">Price</label>
        <input
          id="item-price"
          type="number"
          min="0"
          step="0.01"
          placeholder="Enter price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button type="submit">Add Item</button>
      </form>
    </section>
  );
}