// src/App.jsx
import DbStatus from './components/DbStatus';
import UrlManager from './components/UrlManager';
import './App.css';

function App() {
  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      
      {/* Renders the Header and DB Connection Status */}
      <DbStatus />

      {/* Renders the Form and Table */}
      <UrlManager />

    </main>
  );
}

export default App;