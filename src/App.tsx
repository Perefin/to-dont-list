import Header from './components/Header';
import ToDoDontList from './components/ToDoDontList';
import { useToDontList } from './hooks/useToDontList';
import './App.css';

function App() {
  const { items, error, addItem, toggleAvoided, deleteItem, clearError } =
    useToDontList();

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <ToDoDontList
          items={items}
          error={error}
          onAddItem={addItem}
          onToggleAvoided={toggleAvoided}
          onDeleteItem={deleteItem}
          onClearError={clearError}
        />
      </main>
    </div>
  );
}

export default App;
