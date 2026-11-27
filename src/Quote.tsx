import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { contact, finishes, types, type ProjectType } from './data'
import { ContactLinks, Modal } from './ui'

type Draft = {
  type: ProjectType | ''
  quantity: string
  width: string
  height: string
  unit: string
  unknown: boolean
  finish: string
  space: string
  notes: string
  town: string
  property: string
  service: string
  name: string
  phone: string
  comments: string
}

const steps = ['Tipo de proyecto', 'Características', 'Ubicación', 'Datos de contacto', 'Resumen de solicitud']
const initialDraft: Draft = { type:'', quantity:'1', width:'', height:'', unit:'cm', unknown:false, finish:'', space:'', notes:'', town:'', property:'', service:'', name:'', phone:'', comments:'' }
const clean = (value: string) => value.trim()
const positive = (value: string) => /^\d+(?:[.,]\d+)?$/.test(clean(value)) && Number(clean(value).replace(',', '.')) > 0

function validate(step: number, draft: Draft) {
  const errors: Partial<Record<keyof Draft, string>> = {}
  if (step === 0 && !draft.type) errors.type = 'Selecciona el tipo de proyecto.'
  if (step === 1) {
    if (!/^\d+$/.test(clean(draft.quantity)) || !Number.isSafeInteger(Number(draft.quantity)) || Number(draft.quantity) < 1) errors.quantity = 'Indica una cantidad entera mayor que cero.'
    if (!draft.unknown && !positive(draft.width)) errors.width = 'Escribe un ancho mayor que cero.'
    if (!draft.unknown && !positive(draft.height)) errors.height = 'Escribe un alto mayor que cero.'
  }
  if (step === 2 && !clean(draft.town)) errors.town = 'Indica el municipio o localidad.'
  if (step === 3) {
    if (!clean(draft.name)) errors.name = 'Escribe tu nombre.'
    if (clean(draft.phone)) {
      const digits = draft.phone.replace(/\D/g, '')
      if (!/^\+?[0-9 ()-]+$/.test(clean(draft.phone)) || digits.length < 7 || digits.length > 15) errors.phone = 'Escribe un número de teléfono válido.'
    }
  }
  return errors
}

function buildMessage(draft: Draft, product?: string) {
  const field = (name: string, value: string) => clean(value) && name + ': ' + clean(value)
  return [
    'Hola, Aluminio y Vidrio Carrusel. Quiero cotizar un proyecto.',
    '',
    field('Tipo de proyecto', draft.type),
    product && field('Solución', product),
    field('Cantidad de piezas', draft.quantity),
    'Medidas: ' + (draft.unknown ? 'Por definir' : clean(draft.width) + ' × ' + clean(draft.height) + ' ' + draft.unit + ' (ancho × alto)'),
    field('Acabado', draft.finish), field('Tipo de espacio', draft.space), field('Observaciones', draft.notes),
    field('Municipio o localidad', draft.town), field('Tipo de inmueble', draft.property), field('Apoyo requerido', draft.service),
    field('Nombre', draft.name), field('Teléfono', draft.phone), field('Comentarios', draft.comments),
  ].filter((line, index) => line || index === 1).join('\n')
}

export function Quote({ initialType, initialProduct, onClose }: { initialType?: ProjectType; initialProduct?: string; onClose: () => void }) {
  const [draft, setDraft] = useState<Draft>({ ...initialDraft, type:initialType ?? '' })
  const [product, setProduct] = useState(initialProduct)
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState<Partial<Record<keyof Draft, string>>>({})
  const [status, setStatus] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const form = useRef<HTMLFormElement>(null)
  const initialized = useRef(false)
  useEffect(() => {
    if (initialized.current) heading.current?.focus()
    initialized.current = true
  }, [step])

  function change<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft(current => ({ ...current, [key]:value }))
    setErrors(current => ({ ...current, [key]:undefined }))
    setStatus('')
  }
  function navigate(to: number) {
    setErrors({})
    setStatus('')
    setStep(to)
  }
  function next(event: FormEvent) {
    event.preventDefault()
    if (step >= 4) return
    const current = validate(step, draft)
    if (Object.keys(current).length) {
      setErrors(current)
      form.current?.querySelector<HTMLElement>('[name="' + Object.keys(current)[0] + '"]')?.focus()
      return
    }
    navigate(step + 1)
  }
  function field(key: Exclude<keyof Draft, 'unknown' | 'type'>, label: string, element: ReactNode) {
    return <div className="field"><label htmlFor={'q-' + key}>{label}</label>{element}
      {errors[key] && <small className="error" id={'error-' + key}>{errors[key]}</small>}</div>
  }
  function input(key: Exclude<keyof Draft, 'unknown' | 'type'>, label: string, inputMode: 'text' | 'numeric' | 'decimal' | 'tel' = 'text', autoComplete?: string) {
    return field(key, label, <input id={'q-' + key} name={key} inputMode={inputMode} autoComplete={autoComplete}
      maxLength={key === 'phone' ? 25 : 100} value={draft[key]} aria-required={['quantity','width','height','town','name'].includes(key) || undefined}
      aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? 'error-' + key : undefined} onChange={event => change(key, event.target.value)} />)
  }
  function select(key: 'unit' | 'finish' | 'space' | 'property' | 'service', label: string, options: readonly string[]) {
    return field(key, label, <select id={'q-' + key} name={key} value={draft[key]} onChange={event => change(key, event.target.value)}>
      {key !== 'unit' && <option value="">Por definir</option>}
      {options.map(option => <option key={option}>{option}</option>)}
    </select>)
  }
  function textarea(key: 'notes' | 'comments', label: string) {
    return field(key, label, <textarea id={'q-' + key} name={key} rows={3} maxLength={500} value={draft[key]} onChange={event => change(key, event.target.value)} />)
  }
  const message = buildMessage(draft, product)
  const encoded = encodeURIComponent(message)

  return <Modal title="Cotiza tu proyecto" onClose={onClose}>
    <div className="modal-body quote">
      <p className="eyebrow">Cotiza tu proyecto · Paso {step + 1} de 5</p>
      <progress max={5} value={step + 1} aria-label="Progreso de la cotización" />
      <h2 ref={heading} tabIndex={-1}>{steps[step]}</h2>
      {product && <p className="caption">Solución seleccionada · {product}</p>}
      <form ref={form} onSubmit={next} noValidate>
        {step === 0 && <fieldset className="quote-types" aria-describedby={errors.type ? 'error-type' : undefined}>
          <legend>¿Qué necesitas cotizar?</legend>
          {types.map(type => <label key={type}><input type="radio" name="type" required checked={draft.type === type} onChange={() => {
            if (draft.type !== type) setProduct(undefined)
            change('type', type)
          }} />{type}</label>)}
          {errors.type && <p className="error" id="error-type" role="alert">{errors.type}</p>}
        </fieldset>}
        {step === 1 && <>
          <div className="field-row">{input('quantity','Cantidad de piezas','numeric')}{select('unit','Unidad de medida',['cm','m','mm'])}</div>
          <label className="check-field"><input type="checkbox" checked={draft.unknown} onChange={event => change('unknown',event.target.checked)} />No conozco las medidas</label>
          {!draft.unknown && <div className="field-row">{input('width','Ancho aproximado','decimal')}{input('height','Alto aproximado','decimal')}</div>}
          <div className="field-row">{select('finish','Acabado preferido',finishes.map(item => item.name))}
            {select('space','Tipo de espacio',['Interior','Exterior','Interior y exterior'])}</div>
          {textarea('notes','Observaciones (opcional)')}
        </>}
        {step === 2 && <>
          {input('town','Municipio o localidad')}
          {select('property','Tipo de inmueble',['Casa','Departamento','Local comercial','Oficina','Otro'])}
          {select('service','Necesidad de instalación o asesoría',['Instalación','Asesoría','Instalación y asesoría','Solo suministro'])}
        </>}
        {step === 3 && <>
          {input('name','Nombre','text','name')}
          {input('phone','Teléfono (opcional)','tel','tel')}
          {textarea('comments','Comentarios (opcional)')}
        </>}
        {step === 4 && <>
          <p>Revisa tu solicitud antes de compartirla con Carrusel.</p>
          <div className="edit-steps">{steps.slice(0,4).map((label, index) => <button key={label} type="button" onClick={() => navigate(index)}>Editar {label.toLowerCase()}</button>)}</div>
          <pre className="quote-summary">{message}</pre>
          {contact.whatsapp.enabled && <p id="whatsapp-help">El mensaje abrirá preparado. Revisa el texto y pulsa <strong>Enviar</strong> en WhatsApp.</p>}
          <div className="actions quote-actions">
            {contact.whatsapp.enabled && <a className="button" href={'https://wa.me/' + contact.whatsapp.number + '?text=' + encoded} target="_blank" rel="noreferrer" aria-describedby="whatsapp-help">Abrir WhatsApp</a>}
            <a className="button secondary" href={'mailto:' + contact.email + '?subject=' + encodeURIComponent('Solicitud de cotización') + '&body=' + encoded}>Enviar por correo</a>
            <button type="button" className="text-link" onClick={async () => {
              try { await navigator.clipboard.writeText(message); setStatus('Solicitud copiada.') }
              catch { setStatus('Selecciona el texto del resumen y cópialo manualmente.') }
            }}>Copiar solicitud</button>
          </div>
          {contact.whatsapp.enabled && !contact.whatsapp.verified && <p className="caption">Disponibilidad del número en WhatsApp por confirmar. Puedes llamar o usar otro canal.</p>}
          <p role="status">{status}</p>
          <div className="quote-alternatives"><ContactLinks /></div>
        </>}
        {step < 4 && <div className="quote-controls">
          {step > 0 && <button className="button secondary" type="button" onClick={() => navigate(step - 1)}>Atrás</button>}
          <button className="button" type="submit">{step === 3 ? 'Revisar solicitud' : 'Continuar'}</button>
        </div>}
      </form>
    </div>
  </Modal>
}
