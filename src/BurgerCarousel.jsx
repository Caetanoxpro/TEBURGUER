import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag
} from 'lucide-react';

import './BurgerCarousel.css';

const burgers = [
  {
    id: 1,
    name: 'X-Burger',
    price: 18,
    description: 'Pão, 2 hambúrgueres, presunto e queijo.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900'
  },
  {
    id: 2,
    name: 'X-Salada',
    price: 20,
    description: 'Pão, 2 hambúrgueres, presunto, queijo, alface e tomate.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=900'
  },
  {
    id: 3,
    name: 'X-Bacon',
    price: 23,
    description: 'Pão, 2 hambúrgueres, 2 fatias de queijo e bacon.',
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=900'
  },
  {
    id: 4,
    name: 'X-Calabacon',
    price: 23,
    description: 'Pão, 2 hambúrgueres, bacon, presunto, queijo, cheddar, alface e tomate.',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=900'
  },
  {
    id: 5,
    name: 'Hot Dog',
    price: 25,
    description: 'Pão, salsicha, frango, calabresa, bacon, batata palha, tomate e maionese.',
    image: 'https://images.unsplash.com/photo-1612392062126-2f6b4f7d8f3b?w=900'
  },
  {
    id: 6,
    name: 'Magnífico',
    price: 24,
    description: 'Pão, hambúrguer artesanal, 2 fatias de queijo, cheddar, bacon, alface e tomate.',
    image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=900'
  },
  {
    id: 7,
    name: 'Mag-Duplo',
    price: 28,
    description: 'Pão, 2 hambúrgueres artesanais, 2 fatias de queijo, cheddar, bacon, tomate e alface.',
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=900'
  },
  {
    id: 8,
    name: 'Moda da Casa',
    price: 27,
    description: 'Pão, 2 hambúrgueres, frango, bacon, salsicha, presunto, queijo, cheddar, alface e tomate.',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=900'
  },
  {
    id: 9,
    name: 'X-Churrasco',
    price: 28,
    description: 'Pão, carne bovina, bacon, 2 fatias de queijo, requeijão e tomate.',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=900'
  },
  {
    id: 10,
    name: 'Rodeio',
    price: 25,
    description: 'Pão, hambúrguer artesanal, bacon, cheddar e requeijão.',
    image: 'https://images.unsplash.com/photo-1598182198871-d3f4ab4fd181?w=900'
  }
];

function BurgerCarousel({ onAddToCart }) {
  const [active, setActive] = useState(0);

  const current = burgers[active];

  function nextBurger() {
    setActive((previous) => (previous + 1) % burgers.length);
  }

  function previousBurger() {
    setActive((previous) =>
      (previous - 1 + burgers.length) % burgers.length
    );
  }

  return (
    <section className="burger-carousel" id="cardapio">
      <div className="carousel-heading">
        <span>NOSSO CARDÁPIO</span>

        <h2>
          ESCOLHA SEU <strong>FAVORITO</strong>
        </h2>

        <p>
          Preparados para deixar sua fome com vontade de mais.
        </p>

        <small className="illustrative-notice">
          Imagens meramente ilustrativas. Confira as fotos reais dos nossos
          lanches na galeria.
        </small>
      </div>

      <div className="carousel-content">
        <button
          className="carousel-arrow"
          onClick={previousBurger}
          aria-label="Hambúrguer anterior"
        >
          <ArrowLeft />
        </button>

        <div className="burger-display" key={current.id}>
          <div className="burger-image-container">
            <div className="burger-image-glow"></div>

            <img
              src={current.image}
              alt={current.name}
              className="burger-image"
            />
          </div>

          <div className="burger-details">
            <span className="burger-number">
              LANCHE {String(current.id).padStart(2, '0')} / 10
            </span>

            <h3>{current.name}</h3>

            <p>{current.description}</p>

            <div className="burger-price">
              R$ {current.price.toFixed(2).replace('.', ',')}
            </div>

            <button
              className="add-burger-button"
              onClick={() => onAddToCart(current)}
            >
              <ShoppingBag size={19} />
              ADICIONAR AO PEDIDO
            </button>
          </div>
        </div>

        <button
          className="carousel-arrow"
          onClick={nextBurger}
          aria-label="Próximo hambúrguer"
        >
          <ArrowRight />
        </button>
      </div>

      <div className="carousel-dots">
        {burgers.map((burger, index) => (
          <button
            key={burger.id}
            className={active === index ? 'active' : ''}
            onClick={() => setActive(index)}
            aria-label={`Ver ${burger.name}`}
          />
        ))}
      </div>
    </section>
  );
}

export default BurgerCarousel;