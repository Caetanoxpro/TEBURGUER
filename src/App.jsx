import { useState } from "react";
import {
  ShoppingBag,
  Plus,
  Minus,
  X,
  MessageCircle,
  ArrowRight,
  MapPin,
  Clock,
  Phone,
  Trash2,
} from "lucide-react";

import BurgerCarousel from "./BurgerCarousel";
import Gallery from "./Gallery";
import "./App.css";

const WHATSAPP = "5543998571993";

const initialCustomer = {
  name: "",
  phone: "",
  delivery: "Entrega",
  address: "",
  payment: "Pix",
  change: "",
  notes: "",
};

function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customer, setCustomer] = useState(initialCustomer);

  const formatPrice = (value) =>
    value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

  const addToCart = (product) => {
    setCart((currentCart) => {
      const existing = currentCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });

    setCartOpen(true);
  };

  const changeQuantity = (id, amount) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== id)
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const updateCustomer = (field, value) => {
    setCustomer((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const resetCustomer = () => {
    setCustomer({ ...initialCustomer });
  };

  const finishOrder = () => {
    if (cart.length === 0) {
      alert("Seu carrinho está vazio.");
      return;
    }

    if (!customer.name.trim()) {
      alert("Informe seu nome para continuar.");
      return;
    }

    const phoneDigits = customer.phone.replace(/\D/g, "");

    if (phoneDigits.length < 10 || phoneDigits.length > 13) {
      alert("Informe um telefone válido com DDD.");
      return;
    }

    if (
      customer.delivery === "Entrega" &&
      !customer.address.trim()
    ) {
      alert("Informe o endereço de entrega.");
      return;
    }

    const itemsText = cart
      .map(
        (item) =>
          `${item.quantity}x ${item.name} - ${formatPrice(
            item.price * item.quantity
          )}`
      )
      .join("\n");

    const message = `
🍔 *NOVO PEDIDO - TEBURGER*

*DADOS DO CLIENTE*
Nome: ${customer.name.trim()}
Telefone: ${customer.phone.trim()}

*PEDIDO*
${itemsText}

*TOTAL: ${formatPrice(total)}*

*FORMA DE RECEBIMENTO*
${customer.delivery}
${
  customer.delivery === "Entrega"
    ? `Endereço: ${customer.address.trim()}`
    : ""
}

*FORMA DE PAGAMENTO*
${customer.payment}
${
  customer.payment === "Dinheiro"
    ? `Troco para: ${customer.change.trim() || "Não informado"}`
    : ""
}

*OBSERVAÇÕES*
${customer.notes.trim() || "Nenhuma"}

Obrigado pela preferência!
    `.trim();

    const whatsappURL = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
      message
    )}`;

    const whatsappWindow = window.open(whatsappURL, "_blank");

    if (!whatsappWindow) {
      alert(
        "O navegador bloqueou a abertura do WhatsApp. Permita pop-ups para este site e tente novamente. Seu pedido continua no carrinho."
      );
      return;
    }

    whatsappWindow.opener = null;

    setCart([]);
    resetCustomer();
    setCheckoutOpen(false);
    setCartOpen(false);
  };

  return (
    <>
      <header className="header">
        <a href="#inicio" className="logo">
          Te<span>Burger</span>
        </a>

        <nav className="navigation">
          <a href="#inicio">Início</a>
          <a href="#cardapio">Cardápio</a>
          <a href="#galeria">Galeria</a>
          <a href="#contato">Contato</a>
        </nav>

        <button
          className="header-cart"
          onClick={() => setCartOpen(true)}
          aria-label="Abrir carrinho"
        >
          <ShoppingBag size={20} />
          <span>Carrinho</span>

          {cart.length > 0 && (
            <span className="cart-count">
              {cart.reduce(
                (sum, item) => sum + item.quantity,
                0
              )}
            </span>
          )}
        </button>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-content">
            <span className="hero-label">
              HAMBÚRGUERES ARTESANAIS
            </span>

            <h1>
              SEU NOVO
              <br />
              <span>VÍCIO</span>
              <br />
              FAVORITO.
            </h1>

            <p>
              Sabor de verdade, ingredientes selecionados
              e hambúrgueres preparados especialmente para você.
            </p>

            <a href="#cardapio" className="hero-button">
              VER CARDÁPIO <ArrowRight size={19} />
            </a>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200"
              alt="Hambúrguer artesanal"
            />
          </div>
        </section>

        <section className="intro-section">
          <span>O SABOR QUE VOCÊ MERECE</span>

          <h2>
            FEITO PARA QUEM
            <br />
            <strong>AMA HAMBÚRGUER.</strong>
          </h2>

          <p>
            Cada detalhe importa. Do pão aos ingredientes,
            tudo é preparado para entregar uma experiência especial.
          </p>
        </section>

        <section id="cardapio">
          <BurgerCarousel onAddToCart={addToCart} />
        </section>

        <Gallery />

        <section className="contact-section" id="contato">
          <div className="contact-heading">
            <span>FAÇA SEU PEDIDO</span>

            <h2>
              BATEU A FOME?
              <br />
              <strong>CHAMA A GENTE!</strong>
            </h2>
          </div>

          <div className="contact-grid">
            <div className="contact-card">
              <MapPin />
              <h3>Endereço</h3>
              <p>
                Rua Maria de Souza, 406
                <br />
                Conselheiro Mairinck - PR
              </p>
            </div>

            <div className="contact-card">
              <Clock />
              <h3>Funcionamento</h3>
              <p>Todos os dias</p>
              <p>06:30 às 00:00</p>
            </div>

            <div className="contact-card">
              <Phone />
              <h3>WhatsApp</h3>
              <p>(43) 99857-1993</p>

              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noreferrer"
              >
                Falar agora
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#inicio" className="logo">
          Te<span>Burger</span>
        </a>

        <p>© 2026 TeBurger. Todos os direitos reservados.</p>

        <p>
          Desenvolvido por <strong>Caetano Tech.</strong>
        </p>
      </footer>

      {cartOpen && (
        <div
          className="overlay"
          onClick={() => setCartOpen(false)}
        >
          <aside
            className="cart-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="panel-header">
              <h2>Seu carrinho</h2>

              <button
                onClick={() => setCartOpen(false)}
                aria-label="Fechar carrinho"
              >
                <X />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <ShoppingBag size={45} />
                <h3>Seu carrinho está vazio.</h3>
                <p>Escolha seus favoritos no cardápio!</p>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <img src={item.image} alt={item.name} />

                      <div className="cart-item-info">
                        <h3>{item.name}</h3>
                        <p>{formatPrice(item.price)}</p>

                        <div className="quantity-controls">
                          <button
                            onClick={() =>
                              changeQuantity(item.id, -1)
                            }
                            aria-label={`Diminuir ${item.name}`}
                          >
                            <Minus size={14} />
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() =>
                              changeQuantity(item.id, 1)
                            }
                            aria-label={`Aumentar ${item.name}`}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>

                      <button
                        className="remove-item"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remover ${item.name}`}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-total">
                  <span>Total</span>
                  <strong>{formatPrice(total)}</strong>
                </div>

                <button
                  className="checkout-button"
                  onClick={() => {
                    setCartOpen(false);
                    setCheckoutOpen(true);
                  }}
                >
                  FINALIZAR PEDIDO
                </button>
              </>
            )}
          </aside>
        </div>
      )}

      {checkoutOpen && (
        <div
          className="overlay"
          onClick={() => setCheckoutOpen(false)}
        >
          <div
            className="checkout-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="panel-header">
              <h2>Finalizar pedido</h2>

              <button
                onClick={() => setCheckoutOpen(false)}
                aria-label="Fechar finalização"
              >
                <X />
              </button>
            </div>

            <div className="checkout-form">
              <label>Seu nome</label>
              <input
                type="text"
                placeholder="Digite seu nome"
                value={customer.name}
                onChange={(e) =>
                  updateCustomer("name", e.target.value)
                }
              />

              <label>Telefone</label>
              <input
                type="tel"
                placeholder="Seu telefone com DDD"
                value={customer.phone}
                onChange={(e) =>
                  updateCustomer("phone", e.target.value)
                }
              />

              <label>Como deseja receber?</label>
              <select
                value={customer.delivery}
                onChange={(e) =>
                  updateCustomer("delivery", e.target.value)
                }
              >
                <option>Entrega</option>
                <option>Retirada no local</option>
              </select>

              {customer.delivery === "Entrega" && (
                <>
                  <label>Endereço de entrega</label>

                  <textarea
                    placeholder="Rua, número, bairro e referência"
                    value={customer.address}
                    onChange={(e) =>
                      updateCustomer("address", e.target.value)
                    }
                  />
                </>
              )}

              <label>Forma de pagamento</label>

              <select
                value={customer.payment}
                onChange={(e) =>
                  updateCustomer("payment", e.target.value)
                }
              >
                <option>Pix</option>
                <option>Dinheiro</option>
                <option>Cartão de crédito</option>
                <option>Cartão de débito</option>
              </select>

              {customer.payment === "Dinheiro" && (
                <>
                  <label>Troco para quanto?</label>

                  <input
                    type="text"
                    placeholder="Ex.: R$ 50,00"
                    value={customer.change}
                    onChange={(e) =>
                      updateCustomer("change", e.target.value)
                    }
                  />
                </>
              )}

              <label>Observações do pedido</label>

              <textarea
                placeholder="Alguma observação?"
                value={customer.notes}
                onChange={(e) =>
                  updateCustomer("notes", e.target.value)
                }
              />

              <div className="checkout-total">
                <span>Total do pedido</span>
                <strong>{formatPrice(total)}</strong>
              </div>

              <button
                className="whatsapp-button"
                onClick={finishOrder}
              >
                <MessageCircle size={20} />
                ENVIAR PEDIDO PELO WHATSAPP
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;