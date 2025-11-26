import AddToDontForm from './AddToDontForm';
import ToDoDontItem from './ToDoDontItem';
import type { ToDoDontItem as ToDoDontItemType } from '../hooks/useToDontList';

interface ToDoDontListProps {
  items: ToDoDontItemType[];
  error: string;
  onAddItem: (text: string) => boolean;
  onToggleAvoided: (id: string) => void;
  onDeleteItem: (id: string) => void;
  onClearError: () => void;
}

export default function ToDoDontList({
  items,
  error,
  onAddItem,
  onToggleAvoided,
  onDeleteItem,
  onClearError,
}: ToDoDontListProps) {
  return (
    <div className="todo-dont-list">
      <h2>To-Don't List</h2>
      <p>Things you shouldn't do, but probably will anyway.</p>

      <AddToDontForm
        onAddItem={onAddItem}
        error={error}
        onClearError={onClearError}
      />

      {items.length > 0 ? (
        <div className="todo-dont-items">
          {items.map((item) => (
            <ToDoDontItem
              key={item.id}
              item={item}
              onToggleAvoided={onToggleAvoided}
              onDelete={onDeleteItem}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No to-don'ts yet! Add one to get started.</p>
        </div>
      )}
    </div>
  );
}
