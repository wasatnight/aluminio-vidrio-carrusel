import { useEffect, useState } from "react";
import { media } from "./data";

const slides = ["hero-blanco", "hero-madera", "hero-negro"];

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(() => {
      setCurrent((value) => (value + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  return (
    <>
      <figure className="hero-figure" aria-hidden="true">
        {slides.map((name, index) => (
          <img
            key={name}
            src={media(name)}
            alt=""
            className={`hero-slide ${current === index ? "is-active" : ""}`}
          />
        ))}
      </figure>
      <div className="hero-carousel-controls">
        {slides.map((name, index) => (
          <button
            key={name}
            type="button"
            aria-label={`Mostrar imagen ${index + 1}`}
            aria-pressed={current === index}
            onClick={() => {
              setCurrent(index);
              setPaused(true);
            }}
          />
        ))}
        {!reduced && (
          <button
            type="button"
            className="hero-carousel-pause"
            aria-label={paused ? "Reproducir carrusel" : "Pausar carrusel"}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? "▶" : "Ⅱ"}
          </button>
        )}
      </div>
    </>
  );
}
