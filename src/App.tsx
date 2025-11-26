import Header from './components/Header';
import ToDoDontList from './components/ToDoDontList';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <ToDoDontList />
      </main>
    </div>
  );
}

export default App;
