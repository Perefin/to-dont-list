import { useState } from 'react';

interface AddToDontFormProps {
  onAddItem: (text: string) => boolean;
  error: string;
  onClearError: () => void;
}

export default function AddToDontForm({
  onAddItem,
  error,
  onClearError,
}: AddToDontFormProps) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const success = onAddItem(inputValue);
    if (success) {
      setInputValue('');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (error) {
      onClearError();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-todo-dont-form">
      <div className="form-group">
        <label htmlFor="todo-dont-input">What shouldn't you do?</label>
        <div className="input-wrapper">
          <input
            id="todo-dont-input"
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            placeholder="e.g., Check email first thing in the morning"
            className="todo-dont-input"
            aria-describedby={error ? 'form-error' : undefined}
          />
          <button
            type="submit"
            className="submit-button"
            aria-label="Add to-don't item"
          >
            Add
          </button>
        </div>
        {error && (
          <div id="form-error" className="error-message" role="alert">
            {error}
          </div>
        )}
      </div>
    </form>
  );
}
