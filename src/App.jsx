
import { useState, useEffect } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';
import './style.css';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  // Get items from the API
  async function fetchItems() {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/items');

      if (!response.ok) {
        throw new Error('Failed to load items');
      }

      const data = await response.json();
      setItems(data);
      return data;
    } catch (err) {
      setError('Error: Failed to load items. Please try again.');
      return null;
    } finally {
      setLoading(false);
    }
  }

  // Load items when the app starts
  useEffect(() => {
    fetchItems();
  }, []);

  // Add a new item
  async function addItem(newItem) {
    try {
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newItem)
      });

      if (!response.ok) {
        throw new Error('Failed to add item');
      }

      const createdItem = await response.json();

      setSelectedItem(null);

      // Refresh the list
      await fetchItems();

      // Add the newly created item to the list
      setItems((currentItems) => [
        ...currentItems.filter(
          (item) => item.id !== createdItem.id
        ),
        createdItem
      ]);

      return true;
    } catch (err) {
      setError('Error: Failed to add item.');
      return false;
    }
  }

  return (
    <main className="app-container">

      <header className="app-header">
        <h1>My Items Store</h1>
        <p>Manage your items easily with React</p>
      </header>

      {/* Loading state */}
      {loading && (
        <p role="status" data-testid="loading">
          Loading items...
        </p>
      )}

      {/* Error state */}
      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

      {/* Main application */}
      {!loading && !error && (
        <>
          {selectedItem ? (
            <ItemDetail
              item={selectedItem}
              onBack={() => setSelectedItem(null)}
            />
          ) : (
            <>
              <AddItemForm onAdd={addItem} />

              <ItemList
                items={items}
                onSelect={setSelectedItem}
              />
            </>
          )}
        </>
      )}

    </main>
  );
}
