import type { ToDoDontItem as ToDoDontItemType } from '../hooks/useToDontList';

interface ToDoDontItemProps {
  item: ToDoDontItemType;
  onToggleAvoided: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function ToDoDontItem({
  item,
  onToggleAvoided,
  onDelete,
}: ToDoDontItemProps) {
  const handleToggle = () => {
    onToggleAvoided(item.id);
  };

  const handleDelete = () => {
    onDelete(item.id);
  };

  return (
    <div className="todo-dont-item">
      <div className="item-content">
        <input
          type="checkbox"
          id={`item-${item.id}`}
          checked={item.avoided}
          onChange={handleToggle}
          className="item-checkbox"
          aria-label={`Mark "${item.text}" as avoided`}
        />
        <label
          htmlFor={`item-${item.id}`}
          className={`item-text ${item.avoided ? 'avoided' : ''}`}
        >
          {item.text}
        </label>
      </div>
      <button
        type="button"
        onClick={handleDelete}
        className="delete-button"
        aria-label={`Delete "${item.text}"`}
      >
        Delete
      </button>
    </div>
  );
}
