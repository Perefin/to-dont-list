import { useState } from 'react';

export interface ToDoDontItem {
  id: string;
  text: string;
  avoided: boolean;
}

export function useToDontList() {
  const [items, setItems] = useState<ToDoDontItem[]>([]);
  const [error, setError] = useState<string>('');

  const addItem = (text: string): boolean => {
    // Clear previous errors
    setError('');

    // Trim whitespace
    const trimmedText = text.trim();

    // Validation: prevent empty entries
    if (!trimmedText) {
      setError("Please enter a to-don't item");
      return false;
    }

    // Validation: prevent exact duplicates
    if (items.some((item) => item.text === trimmedText)) {
      setError("This to-don't item already exists");
      return false;
    }

    // Generate unique ID
    const newItem: ToDoDontItem = {
      id: Date.now().toString(),
      text: trimmedText,
      avoided: false,
    };

    setItems((prevItems) => [newItem, ...prevItems]);
    return true;
  };

  const toggleAvoided = (id: string): void => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, avoided: !item.avoided } : item
      )
    );
  };

  const deleteItem = (id: string): void => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const clearError = (): void => {
    setError('');
  };

  return {
    items,
    error,
    addItem,
    toggleAvoided,
    deleteItem,
    clearError,
  };
}
