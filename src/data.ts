export const contact = {
  phone: '222 217 3987',
  dial: '+522222173987',
  email: 'aluminioyvidriocarrusel.admon@gmail.com',
  whatsapp: { number: '522222173987', enabled: true, verified: false },
  instagram: 'https://www.instagram.com/aluminio_y_vidrio_carrusel/',
  facebook: 'https://www.facebook.com/aluminioyvidriocarrusel/',
  location: 'Amozoc de Mota, Puebla, México',
}

export const types = ['Ventanas', 'Puertas', 'Canceles', 'Domos', 'Cristales', 'Otro proyecto'] as const
export type ProjectType = typeof types[number]

export const finishes = [
  { id: 'negro', name: 'Negro', description: 'Un perfil oscuro que dibuja el contorno del vano y contrasta con muros claros.' },
  { id: 'blanco', name: 'Blanco', description: 'Un acabado claro que se integra con muros neutros y carpinterías existentes.' },
  { id: 'natural', name: 'Aluminio natural', description: 'Una apariencia metálica que deja visible el carácter del aluminio.' },
  { id: 'madera', name: 'Tipo madera', description: 'Una textura que aporta tonos cálidos y acompaña materiales como piedra y barro.' },
]

export type Product = {
  id: string
  name: string
  type: ProjectType
  description: string
  features: string[]
  uses: string
  confirmation?: boolean
}
export const products: Product[] = [
  {id:'ventanas', name:'Ventanas de aluminio', type:'Ventanas', description:'Define cómo quieres abrir el espacio a la luz y al exterior.', features:['Perfilería de aluminio', 'Distintas configuraciones de apertura para consultar'], uses:'Recámaras, estancias y espacios de trabajo.'},
  {id:'puertas', name:'Puertas de aluminio', type:'Puertas', description:'Puertas con vidrio o panel para comunicar interiores, patios y accesos.', features:['Perfilería de aluminio', 'Posibilidad de consultar acabado tipo madera'], uses:'Accesos a patios, terrazas y divisiones interiores.'},
  {id:'canceles', name:'Canceles de baño', type:'Canceles', description:'Delimita el área de regadera y conserva la continuidad visual del baño.', features:['Paneles de vidrio', 'Configuración de herrajes según espacio'], uses:'Regaderas en esquina, entre muros o con panel fijo.'},
  {id:'domos', name:'Domos y tragaluces', type:'Domos', description:'Lleva iluminación natural a espacios con poca entrada de luz lateral.', features:['Entrada cenital de luz', 'Dimensiones y composición por definir'], uses:'Pasillos, escaleras y patios interiores. Consultar disponibilidad de tragaluces.'},
  {id:'panoramicas', name:'Soluciones panorámicas', type:'Ventanas', description:'Abre la vista con superficies amplias de vidrio y perfiles de aluminio.', features:['Amplias superficies acristaladas', 'Configuración sujeta a medidas y sitio'], uses:'Salas, terrazas y espacios con vista a jardín.'},
  {id:'cristales', name:'Cristales decorativos', type:'Cristales', description:'Explora texturas en vidrio para matizar la luz y graduar la privacidad.', features:['Texturas y niveles de transparencia por consultar', 'Selección según aplicación'], uses:'Puertas, divisiones y elementos interiores.'},
  {id:'barandales', name:'Barandales de vidrio', type:'Otro proyecto', description:'Explora una solución acristalada para conservar la vista alrededor de desniveles.', features:['Sistema y herrajes sujetos a evaluación', 'Requiere revisar anclajes y condiciones del sitio'], uses:'Escaleras y descansos, previa revisión técnica.', confirmation:true},
  {id:'madera', name:'Acabados tipo madera', type:'Otro proyecto', description:'Elige una apariencia cálida para perfiles de puertas o ventanas.', features:['Apariencia de veta', 'Tonos y compatibilidad por confirmar'], uses:'Accesos, ventanas y puertas de salida a patios.'},
]

export const galleryGroups = ['Todas', 'Ventanas y puertas', 'Interiores', 'Cubiertas'] as const
export const gallery = [
  { image:'panoramicas', name:'Apertura hacia el jardín', group:'Ventanas y puertas' },
  { image:'canceles', name:'División de baño en vidrio', group:'Interiores' },
  { image:'domos', name:'Entrada de luz cenital', group:'Cubiertas' },
  { image:'puertas', name:'Puertas con acabado cálido', group:'Ventanas y puertas' },
  { image:'barandales', name:'Vidrio en caja de escalera', group:'Interiores' },
  { image:'ventanas', name:'Ventana blanca en fachada azul', group:'Ventanas y puertas' },
] as const

export const media = (name: string) => import.meta.env.BASE_URL + 'media/' + name + '.webp'
