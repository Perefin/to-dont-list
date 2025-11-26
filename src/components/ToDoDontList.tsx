import { useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

interface ToDoDontItem {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  completed: boolean;
}

export default function ToDoDontList() {
  const [items, setItems] = useLocalStorage<ToDoDontItem[]>(
    'todo-dont-items',
    []
  );
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      return;
    }

    const newItem: ToDoDontItem = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      createdAt: new Date().toISOString(),
      completed: false,
    };

    setItems([...items, newItem]);
    setTitle('');
    setDescription('');
  };

  const handleToggleComplete = (id: string) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleDeleteItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="todo-dont-list">
      <h2>To-Don't List</h2>
      <p>Things you shouldn't do, but probably will anyway.</p>

      <form onSubmit={handleAddItem} className="add-item-form">
        <div className="form-group">
          <input
            type="text"
            placeholder="What shouldn't you do?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input-title"
          />
        </div>
        <div className="form-group">
          <textarea
            placeholder="Why shouldn't you do it? (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input-description"
            rows={3}
          />
        </div>
        <button type="submit" className="btn-add">
          Add To-Don't
        </button>
      </form>

      <div className="todo-dont-items">
        {items.map((item) => (
          <div
            key={item.id}
            className={`todo-dont-item ${item.completed ? 'completed' : ''}`}
          >
            <div className="item-header">
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => handleToggleComplete(item.id)}
                className="item-checkbox"
                aria-label={`Mark "${item.title}" as ${item.completed ? 'incomplete' : 'complete'}`}
              />
              <h3>{item.title}</h3>
            </div>
            {item.description && <p>{item.description}</p>}
            <div className="item-footer">
              <small>
                Added: {new Date(item.createdAt).toLocaleDateString()}
              </small>
              <button
                onClick={() => handleDeleteItem(item.id)}
                className="btn-delete"
                aria-label={`Delete "${item.title}"`}
              >
                Delete
              </button>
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
