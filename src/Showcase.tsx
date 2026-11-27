import { useState, useRef, useEffect } from 'react'
import { finishes, gallery, galleryGroups } from './data'
import { Icon, Modal, Photo } from './ui'

export function Materials() {
  const [index, setIndex] = useState(0)
  const finish = finishes[index]
  return <section id="acabados" className="materials">
    <div className="shell material-layout">
      <div>
        <p className="eyebrow">Materiales y acabados</p>
        <h2>El carácter<br /> <em>está en el perfil.</em></h2>
        <fieldset className="swatches">
          <legend>Explora un acabado</legend>
          {finishes.map((item, position) => <label key={item.id}>
            <input type="radio" name="finish" checked={index === position} onChange={() => setIndex(position)} />
            <span className={'swatch ' + item.id} aria-hidden="true" />
            <span>{item.name}</span>
          </label>)}
        </fieldset>
        <p className="caption">Muestras conceptuales. Consulta tonos y disponibilidad con Carrusel.</p>
      </div>
      <figure className="material-figure">
        <div className="sample-board" aria-hidden="true">
          <div key={finish.id} className={'profile ' + finish.id}><span /><span /><span /></div>
        </div>
        <figcaption aria-live="polite"><strong>{finish.name}</strong><span>{finish.description}</span></figcaption>
      </figure>
    </div>
  </section>
}

export function Gallery() {
  const [group, setGroup] = useState<typeof galleryGroups[number]>('Todas')
  const [index, setIndex] = useState<number | null>(null)
  const touch = useRef<{ x:number; y:number } | null>(null)
  const visible = gallery.filter(item => group === 'Todas' || item.group === group)
  function move(direction: number) {
    setIndex(current => current === null ? null : (current + direction + visible.length) % visible.length)
  }
  useEffect(() => {
    if (index === null) return
    function onArrow(event: KeyboardEvent) {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        move(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }
    window.addEventListener('keydown', onArrow)
    return () => window.removeEventListener('keydown', onArrow)
  }, [index, visible.length])
  const selected = index === null ? null : visible[index]

  return <section id="galeria" className="section shell">
    <div className="section-head">
      <div><p className="eyebrow">Galería de referencias</p><h2>La luz toma<br /> <em>distintas formas.</em></h2></div>
      <p>Referencias visuales para imaginar cómo se integran perfiles, cristales y acabados en distintos espacios.</p>
    </div>
    <div className="filters" aria-label="Filtrar galería">
      {galleryGroups.map(item => <button key={item} aria-pressed={group === item} onClick={() => setGroup(item)}>{item}</button>)}
    </div>
    <div className="gallery-grid" key={group}>
      {visible.map((item, position) => <button key={item.image} className="gallery-entry" onClick={() => setIndex(position)} aria-label={'Ampliar: ' + item.name}>
        <Photo name={item.image} alt="" />
        <span>{item.name}<Icon name="plus" size={17} /></span>
      </button>)}
    </div>
    {selected && index !== null && <Modal title="Galería de referencias" onClose={() => setIndex(null)}>
      <div className="lightbox" onTouchStart={event => {
        const point = event.touches[0]
        touch.current = { x:point.clientX, y:point.clientY }
      }} onTouchEnd={event => {
        const start = touch.current
        touch.current = null
        if (!start) return
        const point = event.changedTouches[0]
        const dx = point.clientX - start.x
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(point.clientY - start.y)) move(dx > 0 ? -1 : 1)
      }} onTouchCancel={() => { touch.current = null }}>
        <Photo key={selected.image} name={selected.image} alt={'Referencia visual: ' + selected.name} />
        <div className="lightbox-bar">
          <p aria-live="polite"><strong>{selected.name}</strong><br />Referencia visual · {index + 1} de {visible.length}</p>
          <div className="lightbox-actions">
            <button className="icon-button" onClick={() => move(-1)} disabled={visible.length < 2} aria-label="Imagen anterior"><Icon name="left" /></button>
            <button className="icon-button" onClick={() => move(1)} disabled={visible.length < 2} aria-label="Imagen siguiente"><Icon name="right" /></button>
          </div>
        </div>
      </div>
    </Modal>}
  </section>
}
