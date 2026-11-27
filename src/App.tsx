import { useEffect, useRef, useState } from "react";
import { contact, products, type Product, type ProjectType } from "./data";
import { HeroCarousel } from "./HeroCarousel";
import { Brand, Icon, Modal, Photo } from "./ui";
import { Materials, Gallery } from "./Showcase";
import { Quote } from "./Quote";
import { ScrollReveal } from "./ScrollReveal";

const nav = [
  ["Soluciones", "#soluciones"],
  ["Acabados", "#acabados"],
  ["Galería", "#galeria"],
  ["Nosotros", "#nosotros"],
  ["Contacto", "#contacto"],
];

export function App() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState<Product | null>(null);
  const [quote, setQuote] = useState<{
    type?: ProjectType;
    product?: string;
  } | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const quoteTrigger = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    section?.scrollIntoView({ behavior: "instant" });
  }, []);

  function openQuote(type?: ProjectType, product?: string) {
    if (!active)
      quoteTrigger.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
    setActive(null);
    setQuote({ type, product });
  }
  function closeQuote() {
    setQuote(null);
    requestAnimationFrame(() => {
      const trigger = quoteTrigger.current;
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    });
  }

  useEffect(() => {
    if (!menu) return;
    function dismiss(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenu(false);
        menuButton.current?.focus();
      }
    }
    window.addEventListener("keydown", dismiss);
    return () => window.removeEventListener("keydown", dismiss);
  }, [menu]);

  return (
    <>
      <ScrollReveal />
      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>
      <header className="header" id="inicio">
        <div className="shell header-inner">
          <Brand />
          <button
            ref={menuButton}
            type="button"
            className="icon-button menu-toggle"
            aria-label={menu ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menu}
            aria-controls="navigation"
            onClick={() => setMenu(!menu)}
          >
            <span>Menú</span>
            <Icon name="chevron" size={18} />
          </button>
          <nav
            id="navigation"
            className={menu ? "nav open" : "nav"}
            aria-label="Navegación principal"
          >
            {nav.map(([name, href]) => (
              <a key={href} href={href} onClick={() => setMenu(false)}>
                {name}
              </a>
            ))}
            <button
              type="button"
              className="button nav-quote-mobile"
              onClick={() => {
                setMenu(false)
                openQuote()
                quoteTrigger.current = menuButton.current
              }}
            >
              Cotiza tu proyecto
            </button>
          </nav>
          <button className="button header-quote" onClick={() => openQuote()}>
            Cotiza tu proyecto
          </button>
        </div>
      </header>
      <main id="contenido" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <HeroCarousel />
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="rule" aria-hidden="true" /> Amozoc de Mota,
              Puebla <span className="rule" aria-hidden="true" />
            </p>
            <h1 id="hero-title">
              <span>Espacios que</span> <em>transforman.</em>
            </h1>
            <p>
              Diseño, fabricación e instalación de soluciones en aluminio y
              vidrio.
            </p>
            <div className="actions">
              <button className="button" onClick={() => openQuote()}>
                Cotiza tu proyecto
              </button>
              <a className="button hero-secondary" href="#soluciones">
                Explorar soluciones
              </a>
            </div>
          </div>
          <div className="hero-meta shell">
            <a className="hero-phone" href={"tel:" + contact.dial}>
              <Icon name="phone" size={15} /> {contact.phone}
            </a>
            <a
              href="#soluciones"
              className="scroll-link"
              aria-label="Desplazarse a Soluciones"
            >
              <Icon name="down" size={18} />
            </a>
            <span className="hero-attribution">Referencia visual</span>
          </div>
        </section>

        <section id="soluciones" className="section shell">
          <div className="catalog-head">
            <div>
              <p className="eyebrow">Catálogo de soluciones</p>
              <h2>
                Aluminio y vidrio
                <br /> <em>a tu medida.</em>
              </h2>
            </div>
            <p>
              Explora las soluciones y abre cada ficha para ver sus aplicaciones
              y solicitar una cotización.
            </p>
          </div>
          <div className="catalog">
            {products.map((product) => (
              <button
                key={product.id}
                className="product"
                onClick={(event) => {
                  quoteTrigger.current = event.currentTarget;
                  setActive(product);
                }}
              >
                <Photo name={product.id} alt="" />
                <span className="product-label">
                  <span>
                    <strong>{product.name}</strong>
                    {product.confirmation && (
                      <small>Disponibilidad por confirmar</small>
                    )}
                  </span>
                  <span className="product-icon">
                    <Icon name="diagonal" size={17} />
                  </span>
                </span>
              </button>
            ))}
          </div>
          <p className="caption catalog-caption">
            Imágenes ilustrativas. Las configuraciones y acabados se definen con
            Carrusel.
          </p>
        </section>

        <Materials />
        <Gallery />

        <section id="nosotros" className="about">
          <div className="shell about-layout">
            <div>
              <p className="eyebrow">Nosotros</p>
              <h2>
                Del perfil
                <br /> <em>a la instalación.</em>
              </h2>
              <p>
                Nos dedicamos al diseño, armado e instalación de productos de
                aluminio y vidrio, a través de una amplia gama de diseños.
                Estamos comprometidos a la atención, innovación y calidad en
                nuestros procesos, productos y servicios.
              </p>
              <figure>
                <Photo
                  name="taller"
                  alt="Perfiles de aluminio y herramientas sobre un banco de trabajo ilustrativo"
                />
                <figcaption>Referencia visual de taller</figcaption>
              </figure>
            </div>
            <div className="process">
              <h3>Cómo podría avanzar tu proyecto</h3>
              <p>Proceso propuesto, pendiente de confirmar con el negocio.</p>
              <ol>
                {[
                  "Cuéntanos tu proyecto.",
                  "Definición de medidas y características.",
                  "Propuesta y fabricación.",
                  "Instalación.",
                ].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </main>
      <footer id="contacto" className="footer" aria-labelledby="contact-title">
        <div className="shell">
          <div className="footer-main">
            <p className="eyebrow">
              <span className="rule" aria-hidden="true" /> Contacto{" "}
              <span className="rule" aria-hidden="true" />
            </p>
            <h2 id="contact-title">
              <span>Hablemos de</span> <em>tu espacio.</em>
            </h2>
            <p className="contact-location">{contact.location}</p>
            <div className="actions contact-actions">
              <button
                className="button contact-primary"
                onClick={() => openQuote()}
              >
                <Icon name="chat" size={19} />
                {contact.whatsapp.enabled
                  ? "Cotizar por WhatsApp"
                  : "Preparar cotización"}
              </button>
              <a
                className="button contact-secondary"
                href={"tel:" + contact.dial}
              >
                <Icon name="phone" size={17} /> Llamar al {contact.phone}
              </a>
              <a
                className="button contact-secondary"
                href={contact.instagram}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="camera" size={18} /> Instagram
              </a>
            </div>
            {contact.whatsapp.enabled && (
              <p className="contact-note">
                Completa la cotización aquí y envía el mensaje desde WhatsApp.
              </p>
            )}
            <div className="contact-more">
              <a href={"mailto:" + contact.email}>Correo electrónico</a>
              <a href={contact.facebook} target="_blank" rel="noreferrer">
                Facebook
              </a>
            </div>
          </div>
          <div className="footer-base">
            <Brand />
            <span>Demostración comercial</span>
          </div>
        </div>
      </footer>
      {active && (
        <Modal title={active.name} onClose={() => setActive(null)}>
          <Photo
            key={active.id}
            name={active.id}
            alt={"Referencia visual de " + active.name.toLowerCase()}
            className="product-photo"
          />
          <div className="modal-body">
            <p className="eyebrow">
              {active.confirmation
                ? "Disponibilidad por confirmar"
                : "Vista en las referencias"}
            </p>
            <h2>{active.name}</h2>
            <p>{active.description}</p>
            <h3>Características</h3>
            <ul>
              {active.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <h3>Aplicaciones</h3>
            <p>{active.uses}</p>
            <p className="caption">Imagen ilustrativa</p>
            <button
              className="button"
              onClick={() => openQuote(active.type, active.name)}
            >
              Solicitar cotización
            </button>
          </div>
        </Modal>
      )}
      {quote && (
        <Quote
          initialType={quote.type}
          initialProduct={quote.product}
          onClose={closeQuote}
        />
      )}
    </>
  );
}
