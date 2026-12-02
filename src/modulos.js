// Módulos que aparecen en el menú principal (/menu).
// Para agregar un módulo nuevo: suma un objeto a esta lista y reinicia el reloj.
//   id        identificador único (sin espacios)
//   nombre    título de la tarjeta
//   icono     un emoji
//   color     color de acento de la tarjeta
//   desc      una línea que explica para qué sirve
//   panel     página donde se configura (se abre al tocar la tarjeta)
//   overlays  fuentes de navegador para OBS: { nombre, url, tam }
//   proximamente: true  → tarjeta en gris, todavía sin panel
// Y lo que necesita el resto del reloj (todo sale de acá: no hay otras listas que tocar):
//   archivo   su archivo en data/ (entra en las copias de seguridad)
//   github    false → la copia en GitHub no lo sube (tiene claves o datos personales)
//   eventos   avisos en vivo que reciben sus overlays
//   abiertas  rutas que los overlays leen sin iniciar sesión (las páginas de "overlays" ya se abren solas;
//             una ruta terminada en "/" abre todo lo que empieza así)
const MODULOS = [
  {
    id: 'reloj',
    archivo: 'subaton.json', eventos: ['state', 'added', 'sound', 'shutdown', 'recargar', 'estilo'], abiertas: ['/sounds.js', '/sonidos/'],
    nombre: 'Reloj Subatón',
    icono: '⏱️',
    color: '#a77bff',
    desc: 'El reloj, multiplicadores, tiempo que suma cada cosa, sonidos del overlay, historial y pruebas.',
    panel: '/panel',
    overlays: [{ nombre: 'Reloj (alineado a la izquierda)', url: '/overlay?align=left&pops=right', tam: '900 × 150' }],
  },
  {
    id: 'podio',
    archivo: 'podio.json', eventos: ['podio'], abiertas: ['/api/podio', '/iconos.js', '/marca.css'],
    nombre: 'Podio y Metas del mes',
    icono: '🏆',
    color: '#FFD54A',
    desc: 'Top donadores, subs regaladas y bits del mes, metas que se llenan solas y los reyes del mes pasado.',
    panel: '/podio-panel',
    overlays: [
      { nombre: 'Metas del mes', url: '/metas', tam: '306 × 210' },
      { nombre: 'Podio del mes', url: '/podio', tam: '306 × 215' },
      { nombre: 'Top General', url: '/top-general', tam: '306 × 215' },
      { nombre: 'Reyes del mes pasado', url: '/reyes', tam: '640 × 110' },
    ],
  },
  {
    id: 'patitos',
    eventos: ['aporte'],
    nombre: 'Lluvia de patitos',
    icono: '🦆',
    color: '#FFD93B',
    desc: 'Cuando donan por Mercado Pago caen patitos amarillos y por PayPal verdes, y se apilan abajo mezclados (1 por dólar).',
    panel: '/podio-panel#patitos',
    overlays: [{ nombre: 'Lluvia de patitos (pantalla completa)', url: '/patitos', tam: '1920 × 1080' }],
  },
  {
    id: 'codigo',
    archivo: 'codigo.json', eventos: ['codigo'], abiertas: ['/api/codigo'],
    nombre: 'Código de creador',
    icono: '⭐',
    color: '#e3121b',
    desc: 'Tarjeta animada "Apoya a un creador" (Fortnite en Epic y otras plataformas) y cinta de noticias abajo, cada X minutos.',
    panel: '/codigo-panel',
    overlays: [
      { nombre: 'Tarjeta "Apoya a un creador"', url: '/codigo-tarjeta', tam: '520 × 230' },
      { nombre: 'Cinta de noticias (abajo, todo el ancho)', url: '/codigo-cinta', tam: '1920 × 60' },
    ],
  },
  {
    id: 'hype',
    archivo: 'hype.json', eventos: ['hype'], abiertas: ['/api/hype', '/hype-analisis.js'],
    nombre: 'Tren del hype',
    icono: '🚂',
    color: '#ff7a1a',
    desc: 'Cuando arranca el tren del hype en Twitch: entrada animada, barra con vagones, un festejo distinto y más música en cada nivel.',
    panel: '/hype-panel',
    overlays: [{ nombre: 'Tren del hype (pantalla completa)', url: '/hype', tam: '1920 × 1080' }],
  },
  {
    id: 'diagnostico',
    eventos: ['debug-revisar'],
    nombre: 'Debug de overlays',
    icono: '🩺',
    color: '#ff9f43',
    desc: '¿Un overlay no aparece en OBS? Muestra cuáles están corriendo, los recarga y, conectado a OBS, arregla solo los que fallan.',
    panel: '/diagnostico',
    overlays: [],
  },
  {
    id: 'discord',
    archivo: 'discord.json', github: false,
    nombre: 'Rangos en Discord',
    icono: '🎖️',
    color: '#5865f2',
    desc: 'Da roles en tu servidor de Discord a donadores, subs regaladas, bits, suscriptores y Top del mes. Se renuevan cada mes.',
    panel: '/discord-panel',
    overlays: [],
  },
  {
    id: 'multichat',
    archivo: 'multichat.json', github: false,
    nombre: 'Multichat',
    icono: '🗨️',
    color: '#53fc18',
    desc: 'Para ti: lee en un solo lugar lo que te escriben en Twitch, Kick, YouTube y TikTok (todo junto o una columna por plataforma).',
    panel: '/multichat',
    overlays: [],
  },
  {
    id: 'automensajes',
    archivo: 'automensajes.json',
    nombre: 'Mensajes automáticos',
    icono: '💬',
    color: '#5ab0ff',
    desc: 'Un mensaje con emotes en tu chat cada 10 minutos. Se prende con "activar bot" en el chat o con el botón del panel.',
    panel: '/automensajes-panel',
    overlays: [],
  },
  {
    id: 'voz',
    archivo: 'voz.json', eventos: ['voz'], abiertas: ['/voz-audio/'],
    nombre: 'Texto a voz',
    icono: '🔊',
    color: '#ff7ac6',
    desc: 'Lee en voz alta los mensajes de bits y donaciones desde el monto que elijas (pesos o dólares). Opcional: con los puntos del canal.',
    panel: '/voz-panel',
    overlays: [{ nombre: 'Voz (con "Controlar el audio a través de OBS")', url: '/voz', tam: '900 × 200' }],
  },
  {
    id: 'sorteos',
    archivo: 'sorteos.json', eventos: ['sorteo'], abiertas: ['/api/sorteo'],
    nombre: 'Sorteos',
    icono: '🎡',
    color: '#ffcc4d',
    desc: 'Sorteos con !sorteo en el chat y una ruleta animada. Los subs de nivel 2 y 3 tienen más chances.',
    panel: '/sorteos-panel',
    overlays: [{ nombre: 'Ruleta del sorteo', url: '/ruleta', tam: '800 × 800' }],
  },
  {
    id: 'moderacion',
    archivo: 'moderacion.json',
    nombre: 'Moderación automática',
    icono: '🛡️',
    color: '#ff8f5a',
    desc: 'Borra mensajes con palabras prohibidas (diccionario editable) y da timeout si reinciden. Opcional: links y mayúsculas.',
    panel: '/moderacion-panel',
    overlays: [],
  },
  {
    id: 'creditos',
    archivo: 'creditos.json', eventos: ['creditos'], abiertas: ['/api/creditos'],
    nombre: 'Créditos del final',
    icono: '🎬',
    color: '#5ab0ff',
    desc: 'Créditos al terminar el stream, armados solos con los subs, bits, donaciones, seguidores, raids y chat de hoy.',
    panel: '/creditos-panel',
    overlays: [{ nombre: 'Créditos (pantalla completa)', url: '/creditos', tam: '1920 × 1080' }],
  },
  {
    id: 'respaldo',
    nombre: 'Copias de seguridad',
    icono: '💾',
    color: '#3ddc97',
    desc: 'Copias automáticas de subs, bits, donaciones, podio y ajustes fuera de la carpeta del reloj. Si algo se borra, se recupera solo.',
    panel: '/respaldo-panel',
    overlays: [],
  },
  {
    id: 'config',
    nombre: 'Configuración',
    icono: '⚙️',
    color: '#9a96ab',
    desc: 'Stream y registros, acceso remoto y usuarios, conexiones (Twitch, PayPal, Mercado Pago) y comandos del chat.',
    panel: '/configuracion',
    overlays: [],
  },
  {
    id: 'mods',
    nombre: 'Panel de moderadores',
    icono: '🛡️',
    color: '#4aa3ff',
    desc: 'Lo que ven tus mods desde otra PC o el celular. Los usuarios y permisos se crean en Configuración → Acceso remoto.',
    panel: '/mod',
    overlays: [],
  },
];

// ---------- Listas que salen solas de los módulos ----------
const rutaDe = (url) => url.split(/[?#]/)[0];
// Rutas sin login: las páginas de los overlays (con y sin .html) y las "abiertas" de cada módulo
function rutasAbiertas() {
  const exactas = new Set(), prefijos = [];
  for (const m of MODULOS) {
    for (const o of m.overlays || []) { const r = rutaDe(o.url); exactas.add(r); exactas.add(r + '.html'); }
    for (const r of m.abiertas || []) (r.endsWith('/') ? prefijos.push(r) : exactas.add(r));
  }
  return { exactas, prefijos };
}
const eventosOverlay = () => new Set(MODULOS.flatMap((m) => m.eventos || []));
// Archivos de data/ para las copias (soloGithub: sin los que tienen claves o datos personales)
const archivosDatos = ({ soloGithub = false } = {}) => MODULOS.filter((m) => m.archivo && (!soloGithub || m.github !== false)).map((m) => m.archivo);

module.exports = { MODULOS, rutasAbiertas, eventosOverlay, archivosDatos };
