import { useSelector } from 'react-redux';

export default function Navbar({ onNavigate, activePage }) {
  const items = useSelector((state) => state.cart.items);
  const cartCount = items.reduce((total, item) => total + item.quantity, 0);

  function navigate(event, page) {
    event.preventDefault();
    onNavigate(page);
  }

  return (
    <header className="site-header">
      <button className="brand" type="button" onClick={() => onNavigate('home')}>
        <span className="brand-mark" aria-hidden="true">✿</span>
        <span>
          <strong>Paradise Nursery</strong>
          <small>Plantas para tu hogar</small>
        </span>
      </button>

      <nav className="main-nav" aria-label="Navegacion principal">
        <a
          href="#inicio"
          className={activePage === 'home' ? 'active' : ''}
          aria-current={activePage === 'home' ? 'page' : undefined}
          onClick={(event) => navigate(event, 'home')}
        >
          Inicio
        </a>
        <a
          href="#plantas"
          className={activePage === 'plants' ? 'active' : ''}
          aria-current={activePage === 'plants' ? 'page' : undefined}
          onClick={(event) => navigate(event, 'plants')}
        >
          Plantas
        </a>
        <a
          href="#carrito"
          className={`cart-nav-link ${activePage === 'cart' ? 'active' : ''}`}
          aria-current={activePage === 'cart' ? 'page' : undefined}
          onClick={(event) => navigate(event, 'cart')}
        >
          <span aria-hidden="true">🛒</span>
          Carrito
          <span className="cart-count" aria-label={`${cartCount} articulos en el carrito`}>
            {cartCount}
          </span>
        </a>
      </nav>
    </header>
  );
}
