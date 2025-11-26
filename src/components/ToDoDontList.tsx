import { useState } from 'react';

interface ToDoDontItem {
  id: string;
  title: string;
  description: string;
  createdAt: Date;
  avoided: boolean;
}

export default function ToDoDontList() {
  const [items, setItems] = useState<ToDoDontItem[]>([
    {
      id: '1',
      title: "Don't procrastinate on this project",
      description: "A reminder to actually build the to-don't list app",
      createdAt: new Date(),
      avoided: false,
    },
  ]);

  const [newItem, setNewItem] = useState({ title: '', description: '' });
  const [isAdding, setIsAdding] = useState(false);

  const addItem = () => {
    if (newItem.title.trim()) {
      const item: ToDoDontItem = {
        id: Date.now().toString(),
        title: newItem.title.trim(),
        description: newItem.description.trim(),
        createdAt: new Date(),
        avoided: false,
      };
      setItems([item, ...items]);
      setNewItem({ title: '', description: '' });
      setIsAdding(false);
    }
  };

  const toggleAvoided = (id: string) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, avoided: !item.avoided } : item
      )
    );
  };

  const deleteItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="todo-dont-list">
      <div className="list-header">
        <h2>To-Don't List</h2>
        <p>Things you shouldn't do, but probably will anyway.</p>
        <button className="add-button" onClick={() => setIsAdding(!isAdding)}>
          {isAdding ? 'Cancel' : "+ Add To-Don't"}
        </button>
      </div>

      {isAdding && (
        <div className="add-form">
          <input
            type="text"
            placeholder="What shouldn't you do?"
            value={newItem.title}
            onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
            className="input-title"
          />
          <textarea
            placeholder="Why is this a bad idea? (optional)"
            value={newItem.description}
            onChange={(e) =>
              setNewItem({ ...newItem, description: e.target.value })
            }
            className="input-description"
            rows={3}
          />
          <div className="form-actions">
            <button onClick={addItem} className="submit-button">
              Add to List
            </button>
          </div>
        </div>
      )}

      <div className="todo-dont-items">
        {items.map((item) => (
          <div
            key={item.id}
            className={`todo-dont-item ${item.avoided ? 'avoided' : ''}`}
          >
            <div className="item-content">
              <div className="item-header">
                <h3 className={item.avoided ? 'strikethrough' : ''}>
                  {item.title}
                </h3>
                <div className="item-actions">
                  <button
                    onClick={() => toggleAvoided(item.id)}
                    className={`toggle-button ${item.avoided ? 'avoided' : ''}`}
                  >
                    {item.avoided ? '✓ Avoided' : 'Avoid'}
                  </button>
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="delete-button"
                  >
                    ×
                  </button>
                </div>
              </div>
              {item.description && (
                <p className={item.avoided ? 'strikethrough' : ''}>
                  {item.description}
                </p>
              )}
              <small>Added: {item.createdAt.toLocaleDateString()}</small>
            </div>
          </div>
        ))}
      </div>

      {items.length === 0 && (
        <div className="empty-state">
          <p>No to-don'ts yet! Add one to get started.</p>
        </div>
      )}
    </div>
  );
}
