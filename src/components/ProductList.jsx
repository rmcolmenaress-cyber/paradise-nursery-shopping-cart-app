import { useDispatch, useSelector } from 'react-redux';
import Navbar from './Navbar';
import { plants, plantCategories } from '../data/plants';
import { addToCart } from '../redux/CartSlice';
import { formatPrice } from '../utils/formatPrice';

const fallbackImage = 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=85';

export default function ProductList({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  function isInCart(plantId) {
    return cartItems.some((item) => item.id === plantId);
  }

  function handleImageError(event) {
    event.currentTarget.onerror = null;
    event.currentTarget.src = fallbackImage;
  }

  return (
    <div className="app-page">
      <Navbar onNavigate={onNavigate} activePage="plants" />

      <main className="page-content" id="plantas">
        <section className="page-intro">
          <p className="eyebrow">Coleccion de interior</p>
          <h1>Encuentra tu proxima planta</h1>
          <p>
            Explora nuestra seleccion, descubre tus favoritas y agrega un poco
            de naturaleza a tus espacios.
          </p>
        </section>

        {plantCategories.map((category) => {
          const categoryPlants = plants.filter((plant) => plant.category === category);

          return (
            <section className="category-section" key={category}>
              <div className="category-heading">
                <h2>{category}</h2>
                <span>{categoryPlants.length} plantas</span>
              </div>

              <div className="product-grid">
                {categoryPlants.map((plant) => {
                  const added = isInCart(plant.id);

                  return (
                    <article className="product-card" key={plant.id}>
                      <div className="product-image-wrap">
                        <img
                          className="product-image"
                          src={plant.image}
                          alt={plant.name}
                          loading="lazy"
                          onError={handleImageError}
                        />
                        <span className="product-category">{category}</span>
                      </div>

                      <div className="product-info">
                        <h3>{plant.name}</h3>
                        <p className="product-description">{plant.description}</p>
                        <div className="product-buy-row">
                          <strong className="product-price">{formatPrice(plant.price)}</strong>
                          <button
                            className={`button ${added ? 'button-added' : 'button-primary'}`}
                            type="button"
                            disabled={added}
                            onClick={() => dispatch(addToCart(plant))}
                          >
                            {added ? 'Agregada' : 'Agregar al Carrito'}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </main>

      <footer className="site-footer">
        <span>Paradise Nursery</span>
        <span>Un hogar mas verde, un dia a la vez.</span>
      </footer>
    </div>
  );
}
