import { useEffect, useRef, useState, type ReactNode } from 'react'
import { contact, media } from './data'

export function Icon({ name, size = 20 }: { name: 'arrow' | 'diagonal' | 'down' | 'close' | 'chevron' | 'phone' | 'chat' | 'camera' | 'left' | 'right' | 'plus' | 'check', size?: number }) {
  const paths = {
    arrow: 'M4 12h15m-6-6 6 6-6 6', diagonal: 'M5 19 19 5M7 5h12v12',
    down: 'M12 4v15m-6-6 6 6 6-6', close: 'm6 6 12 12M18 6 6 18',
    chevron: 'm6 9 6 6 6-6', phone: 'M6 3h4l2 5-3 2a15 15 0 0 0 5 5l2-3 5 2v4c0 2-2 3-4 3C10 20 4 14 3 7c0-2 1-4 3-4Z',
    chat: 'M20.5 11.5a8.5 8.5 0 0 1-12.4 7.55L4 20l.9-4.1a8.5 8.5 0 1 1 15.6-4.4ZM8 12h.01M12 12h.01M16 12h.01',
    camera: 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm1.5-5.5h.01',

    left: 'm15 5-7 7 7 7', right: 'm9 5 7 7-7 7', plus: 'M12 5v14M5 12h14', check: 'm4 12 5 5L20 6',
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}

export function Brand() {
  return (
    <a className="brand" href="#inicio"
      aria-label="Aluminio y Vidrio Carrusel, inicio">
      <svg
        width="42"
        height="50"
        viewBox="0 0 42 50"
        fill="none"
        stroke="#f2d3a0"
        strokeWidth="1.8"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <rect x="2" y="2" width="38" height="46" />
        <path d="M21 2V48 M2 25H40 M8 19L16 10 M26 39L34 30" />
      </svg>
      <span>
        <strong>Carrusel</strong>
        <small style={{ color: '#f2d3a0' }}>
          Aluminio y vidrio
        </small>
      </span>
    </a>
  )
}

export function Photo({ name, alt, eager = false, className = '' }: { name: string; alt: string; eager?: boolean; className?: string }) {
  const [failed, setFailed] = useState(false)
  return <div className={'photo ' + className}>
    {failed ? <span className="photo-placeholder" role="img" aria-label={alt + '. Imagen pendiente.'}>Imagen pendiente</span> :
      <img src={media(name)} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} onError={() => setFailed(true)} />}
  </div>
}

export function Modal({ children, title, onClose }: { children: ReactNode; title: string; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const node = dialog.current
    if (!node) return
    const trigger = document.activeElement
    node.showModal()
    return () => {
      node.close()
      if (trigger instanceof HTMLElement && trigger.isConnected && !document.querySelector('dialog[open]')) trigger.focus({ preventScroll:true })
    }
  }, [])
  return <dialog ref={dialog} aria-label={title} onCancel={event => { event.preventDefault(); onClose() }}
    onClick={event => { if (event.target === event.currentTarget) onClose() }}>
    <div className="modal-content">
      <button className="icon-button modal-close" type="button" onClick={onClose} aria-label="Cerrar" autoFocus><Icon name="close" /></button>
      {children}
    </div>
  </dialog>
}

export function ContactLinks() {
  return <>
    <a href={'tel:' + contact.dial}>Llamar al {contact.phone}</a>
    <a href={'mailto:' + contact.email}>Correo electrónico</a>
    <a href={contact.facebook} target="_blank" rel="noreferrer">Facebook</a>
    <a href={contact.instagram} target="_blank" rel="noreferrer">Instagram</a>
  </>
}
