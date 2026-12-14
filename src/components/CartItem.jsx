import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Navbar from './Navbar';
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart
} from '../redux/CartSlice';
import { formatPrice } from '../utils/formatPrice';

const fallbackImage = 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=85';

export default function CartItem({ onNavigate }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const [checkoutMessage, setCheckoutMessage] = useState('');

  const totalItems = items.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = items.reduce((total, item) => total + item.price * item.quantity, 0);

  function handleImageError(event) {
    event.currentTarget.onerror = null;
    event.currentTarget.src = fallbackImage;
  }

  return (
    <div className="app-page">
      <Navbar onNavigate={onNavigate} activePage="cart" />

      <main className="page-content cart-page" id="carrito">
        <section className="page-intro cart-intro">
          <p className="eyebrow">Tu seleccion</p>
          <h1>Tu carrito de compras</h1>
          <p>Revisa tus plantas y ajusta las cantidades antes de continuar.</p>
        </section>

        {items.length === 0 ? (
          <section className="empty-cart">
            <div className="empty-cart-icon" aria-hidden="true">🪴</div>
            <h2>Tu carrito esta vacio</h2>
            <p>Explora nuestras plantas y encuentra una nueva favorita.</p>
            <button className="button button-primary" type="button" onClick={() => onNavigate('plants')}>
              Continuar comprando
            </button>
          </section>
        ) : (
          <div className="cart-layout">
            <section className="cart-list" aria-label="Productos seleccionados">
              {items.map((item) => (
                <article className="cart-row" key={item.id}>
                  <img
                    className="cart-item-image"
                    src={item.image}
                    alt={item.name}
                    onError={handleImageError}
                  />

                  <div className="cart-item-details">
                    <span className="product-category-text">{item.category}</span>
                    <h2>{item.name}</h2>
                    <p>{formatPrice(item.price)} por unidad</p>
                    <button
                      className="remove-button"
                      type="button"
                      onClick={() => dispatch(removeFromCart(item.id))}
                      aria-label={`Eliminar ${item.name} del carrito`}
                    >
                      Eliminar
                    </button>
                  </div>

                  <div className="quantity-control" aria-label={`Cantidad de ${item.name}`}>
                    <button
                      type="button"
                      onClick={() => dispatch(decreaseQuantity(item.id))}
                      aria-label={`Disminuir cantidad de ${item.name}`}
                    >
                      −
                    </button>
                    <span aria-live="polite">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => dispatch(increaseQuantity(item.id))}
                      aria-label={`Aumentar cantidad de ${item.name}`}
                    >
                      +
                    </button>
                  </div>

                  <strong className="cart-line-total">
                    {formatPrice(item.price * item.quantity)}
                  </strong>
                </article>
              ))}
            </section>

            <aside className="cart-summary">
              <h2>Resumen del pedido</h2>
              <div className="summary-line">
                <span>Articulos</span>
                <span>{totalItems}</span>
              </div>
              <div className="summary-line">
                <span>Subtotal</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="summary-line summary-total">
                <span>Total</span>
                <strong>{formatPrice(totalPrice)}</strong>
              </div>
              <button
                className="button button-primary checkout-button"
                type="button"
                onClick={() => setCheckoutMessage('El proceso de pago estara disponible proximamente.')}
              >
                Finalizar compra
              </button>
              {checkoutMessage && <p className="checkout-message" role="status">{checkoutMessage}</p>}
              <button
                className="continue-button"
                type="button"
                onClick={() => onNavigate('plants')}
              >
                Continuar comprando
              </button>
            </aside>
          </div>
        )}
      </main>

      <footer className="site-footer">
        <span>Paradise Nursery</span>
        <span>Gracias por elegir un hogar mas verde.</span>
      </footer>
    </div>
  );
}
