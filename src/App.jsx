import { useState } from 'react';
import AboutUs from './components/AboutUs';
import ProductList from './components/ProductList';
import CartItem from './components/CartItem';
import './App.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  if (currentPage === 'plants') {
    return <ProductList onNavigate={setCurrentPage} />;
  }

  if (currentPage === 'cart') {
    return <CartItem onNavigate={setCurrentPage} />;
  }

  return (
    <main className="home-page">
      <div className="home-overlay" />
      <div className="home-content">
        <AboutUs />
        <button
          className="button button-light home-start-button"
          type="button"
          onClick={() => setCurrentPage('plants')}
        >
          Comenzar <span aria-hidden="true">→</span>
        </button>
      </div>
      <div className="home-bottom-note">
        <span aria-hidden="true">✿</span>
        <span>Plantas seleccionadas para crecer contigo</span>
      </div>
    </main>
  );
}
