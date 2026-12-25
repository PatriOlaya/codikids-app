import { lazy, Suspense, useState } from 'react'
import { articles, faq, levels, pages, whatsapp, learningRoutes, newCourses, courseWhatsApp, internationalPath, internationalCountries, internationalWhatsApp } from './content'
import './marketing.css'
import HeroCarousel from './HeroCarousel'
import ProjectCarousel from './ProjectCarousel'
import FamilyReviews, { ReviewForm } from './FamilyReviews'
import KitCarousel from './KitCarousel'


const CODI_IMAGE = '/images/codi-2027.webp'
const CODI_ICON = '/images/codi-icon.png'
function BrandLogo({ footer = false }) {
  return <a className={footer ? 'm-logo m-logo-footer' : 'm-logo'} href="/" aria-label="CODIKIDS, inicio"><img src={CODI_ICON} alt="" width="48" height="48"/><span className="m-brand-wordmark">CODI<span>KIDS</span></span></a>
}
function SiteHeader({ path }) {
  const [open, setOpen] = useState(false)
  const nav = [['/#rutas','Rutas'],['/#juegos-scratch','Juegos gratis'],[internationalPath,'Internacional'],['/programacion-para-ninos-ibague','Ibagué'],['/#kit-misiones','Kit de misiones'],['/#familias','Familias'],['/blog','Blog']]
  return <header className="m-header">
    <BrandLogo/>
    <button className="m-menu-button" type="button" aria-expanded={open} aria-controls="m-primary-nav" onClick={()=>setOpen(v=>!v)}><span aria-hidden="true">{open?'✕':'☰'}</span> {open?'Cerrar':'Menú'}</button>
    <nav id="m-primary-nav" aria-label="Navegación principal" className={open ? 'm-nav-open' : ''} onKeyDown={e=>{if(e.key==='Escape')setOpen(false)}}>{nav.map(([href,label])=><a href={href} key={href} aria-current={path===href?'page':undefined} onClick={()=>setOpen(false)}>{label}</a>)}</nav>
    <a className="m-access" href="/entrar">Acceso estudiantes <span aria-hidden="true">↗</span></a>
  </header>
}
const guideChoices = [
 { title:'Nunca ha programado', hint:'Es su primera aventura', answer:'Empecemos por Exploradores.', detail:'Aprenderá las bases de Scratch desde cero y construirá sus primeros juegos o animaciones, a su ritmo.', route:'/curso-scratch-para-ninos', link:'Conocer Exploradores' },
 { title:'Ya ha usado Scratch', hint:'Quiere avanzar y crear más', answer:'Exploremos Ninja o Maestro.', detail:'Revisamos su experiencia para elegir el nivel adecuado. Puede desarrollar controles, animaciones, reglas y juegos más completos.', route:'/curso-scratch-para-ninos', link:'Conocer la ruta Scratch' },
 { title:'Quiere fortalecer su lógica', hint:'Le gustan los retos y las ideas nuevas', answer:'Descubramos Game Dev Lab.', detail:'En GDevelop aprende programación visual por eventos, diseña condiciones, prueba soluciones y corrige sus reglas.', route:'/curso-gdevelop-para-ninos', link:'Conocer Game Dev Lab' },
 { title:'Le interesa la web o robótica', hint:'Quiere explorar otros caminos', answer:'Hay otras rutas para crear.', detail:'También puede aprender a diseñar páginas web o conocer los principios de la robótica. Consulta qué nivel se ajusta a sus intereses.', route:'/#rutas', link:'Ver todas las rutas' },
]
function CodiGuide() {
  const [choice, setChoice] = useState(null)
  const selected = choice === null ? null : guideChoices[choice]
  return <section className="m-section m-codi-guide" id="guia-codi" aria-labelledby="codi-guide-title">
    <div className="m-codi-guide-intro"><div className="m-codi-guide-avatar"><img src={CODI_ICON} alt="" width="128" height="128" loading="lazy"/></div><div><span className="m-label">TU GUÍA DE AVENTURAS · CODI</span><h2 id="codi-guide-title">¿Por dónde empezamos?</h2><p>Selecciona lo que mejor describe a tu hijo y Codi te sugiere una ruta.</p></div></div>
    <div className="m-codi-options" role="group" aria-label="Elige el punto de partida">{guideChoices.map((item,i)=><button type="button" className="m-codi-option" key={item.title} aria-pressed={choice===i} onClick={()=>setChoice(i)}><span className="m-choice-num" aria-hidden="true">0{i+1}</span><span><strong>{item.title}</strong><small>{item.hint}</small></span><span className="m-choice-arrow" aria-hidden="true">↗</span></button>)}</div>
    <div className="m-codi-result" aria-live="polite">{selected ? <><div><strong>{selected.answer}</strong><p>{selected.detail}</p><p className="m-small">La docente confirma el nivel tras conocer al estudiante.</p></div><a className="m-button" href={selected.route}>{selected.link} →</a></> : <p>Elige una opción para descubrir el siguiente paso. No necesitas crear una cuenta.</p>}</div>
  </section>
}
function CodiHero() {
  return <section className="m-hero m-codi-hero">
    <div className="m-hero-copy"><span className="m-label m-hero-eyebrow"><i/> PROGRAMACIÓN PARA NIÑOS · CLASES ONLINE</span>
      <h1>Tu hijo imagina.<br/><em>Con Codi, crea.</em></h1>
      <p>De consumidor de tecnología a pequeño creador. Aprende programación en español, construye videojuegos, animaciones e historias, fortalece su lógica y explora nuevas formas de crear.</p>
      <div className="m-actions"><a className="m-button" href="#guia-codi">Encuentra su ruta ↗</a><a className="m-secondary" href="#juegos-scratch">▶ Prueba un juego</a></div>
      <div className="m-hero-details"><span>Clases individuales en vivo</span><span>45 minutos por clase</span><span>Proyectos propios</span></div>
      <p className="m-home-international">¿Vives fuera de Colombia? <a href={internationalPath}>Conoce las clases internacionales ↗</a></p>
    </div>
    <div className="m-codi-stage"><div className="m-codi-halo" aria-hidden="true"/><div className="m-codi-orbit" aria-hidden="true"/><span className="m-codi-chip m-codi-chip-top" aria-hidden="true">✦ IMAGINA</span><span className="m-codi-chip m-codi-chip-left" aria-hidden="true">&lt;/&gt; PROGRAMA</span><span className="m-codi-chip m-codi-chip-right" aria-hidden="true">✓ CREA</span>
      <img className="m-codi-hero-image" src={CODI_IMAGE} alt="Codi, la mascota de CODIKIDS, un robot alegre que acompaña a los pequeños creadores" width="720" height="916" fetchPriority="high"/>
      <div className="m-codi-speech"><span>¡HOLA, SOY CODI!</span><strong>¿Listo para construir tus ideas?</strong></div>
    </div>
  </section>
}
function RouteShowcase() {
  return <section className="m-section m-course-showcase" aria-labelledby="m-course-title"><div><span className="m-label">EXPLORA CON CODI</span><h2 id="m-course-title">Cuatro mundos para crear</h2><p>Una aventura de aprendizaje en cada ruta. Desliza entre las opciones o usa las flechas para descubrir lo que puede construir tu hijo.</p><a className="m-secondary" href="#rutas">Comparar todas las rutas →</a></div><HeroCarousel/></section>
}

const ProyectosScratch = lazy(() => import('../components/ProyectosScratch'))
const DEMOS_SCRATCH = [
 { id:'derek', nombre:'Woody al rescate', etiqueta:'MUESTRA DE PROYECTO DE CLASE · SCRATCH', descripcion:'Rescata a los juguetes, esquiva a los robots y llega a Sunnyside. Una muestra real del proyecto trabajado en CODIKIDS.', habilidad:'Movimiento, rescates, condiciones y vidas', accion:'Jugar Woody al rescate', preview:'/scratch/previews/woody-demo-cover.webp' },
 { id:'estelar', nombre:'Aventura Estelar', etiqueta:'NIVEL 1 · EXPLORADORES', descripcion:'Pilota una nave, reúne estrellas y evita meteoritos en tres mundos llenos de color.', habilidad:'Movimiento, puntos y vidas', accion:'Jugar Aventura Estelar' },
 { id:'portal', nombre:'Guardianes del Portal', etiqueta:'NIVEL 3 · MAESTRO', descripcion:'Domina el doble salto, esquiva la lava y reúne cristales para abrir cada portal.', habilidad:'Saltos, colisiones y escenarios', accion:'Jugar Guardianes del Portal' },
 { id:'bosque', nombre:'El bosque de los colores', etiqueta:'CUENTO ANIMADO · 3 MINIJUEGOS', descripcion:'Elige tu compañero y tu camino. Devuelve la luz al bosque con memoria, música y exploración.', habilidad:'Historias, decisiones e interacción', accion:'Explorar el bosque de los colores' },
]
function ScratchShowcase() {
 const [proyecto,setProyecto] = useState(null)
 function abrir(e,id) {
  if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  e.preventDefault();setProyecto(id)
 }
 return <section id="juegos-scratch" className="m-section m-scratch-showcase" aria-labelledby="m-scratch-title">
  <span className="m-label">HECHO CON SCRATCH · JUEGA SIN REGISTRARTE</span>
  <h2 id="m-scratch-title">Primero lo juegan. Después, aprenden a crearlo.</h2>
  <p>Juega una muestra de un proyecto trabajado en las clases de CODIKIDS, dos videojuegos de ejemplo y una historia interactiva. Explora lo que se puede construir programando con bloques.</p>
  <ProjectCarousel items={DEMOS_SCRATCH}>{DEMOS_SCRATCH.map((j,i)=><article className="m-card m-scratch-card" key={j.id} role="group" aria-roledescription="diapositiva" aria-label={`${i+1} de ${DEMOS_SCRATCH.length}: ${j.nombre}`}>
   <img src={j.preview || `/scratch/previews/${j.id}.svg`} alt={`Escenario de ${j.nombre}`} width="480" height="300" loading="lazy"/>
   <div className="m-scratch-copy"><span className="m-label">{j.etiqueta}</span><h3>{j.nombre}</h3><p>{j.descripcion}</p><span className="m-scratch-skill">✦ {j.habilidad}</span><a className="m-button" href={`/scratch/player.html?proyecto=${j.id}`} aria-label={j.accion} aria-haspopup="dialog" onClick={e=>abrir(e,j.id)}>{j.id==='bosque'?'Explorar el cuento':'▶ Jugar ahora'}</a></div>
  </article>)}</ProjectCarousel>
  <p className="m-small">Gratis, desde el navegador y sin iniciar sesión. Pulsa la bandera verde para comenzar.</p>
  {proyecto && <Suspense fallback={<div className="m-game-loading" role="status"><p>Preparando tu proyecto de Scratch…</p><button type="button" onClick={()=>setProyecto(null)}>Cerrar</button></div>}><ProyectosScratch proyecto={proyecto} onCerrar={()=>setProyecto(null)}/></Suspense>}
 </section>
}

const CTA = () => <a className="m-button" href={whatsapp}>Consultar por WhatsApp ↗</a>
function Cards() { return <div className="m-grid">{levels.map(([name, intro, topics, project], i) => <article className={`m-card m-level-card m-level-${i+1}`} key={name}><span className="m-level-number" aria-hidden="true">0{i+1}</span><span className="m-label">NIVEL 0{i + 1}</span><h3>{name}</h3><strong>{intro}</strong><p>{topics}</p><p><b>Proyecto:</b> {project}</p><a href="/curso-scratch-para-ninos">Conocer la ruta →</a></article>)}</div> }
function FAQ() { return <section className="m-section"><h2>Preguntas frecuentes</h2>{faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section> }
function Method() { return <section className="m-section"><span className="m-label">APRENDER HACIENDO</span><h2>Una idea. Ocho clases. Un proyecto propio.</h2><div className="m-grid">{[['01 · Explorar', 'La docente explica una mecánica y el niño prueba cómo funciona.'], ['02 · Construir', 'Cada clase de 45 minutos añade reglas y desafíos al proyecto.'], ['03 · Compartir', 'El niño entrega sus inventos, recibe revisión y la familia sigue su progreso.']].map(([t, p]) => <article className="m-card" key={t}><h3>{t}</h3><p>{p}</p></article>)}</div></section> }
function BlogLinks({ current }) { return <section className="m-section"><h2>Ideas para acompañar su aprendizaje</h2><div className="m-grid">{articles.filter(a => a.slug !== current).map(a => <article className="m-card" key={a.slug}><span className="m-label">GUÍA PARA FAMILIAS</span><h3><a href={'/blog/' + a.slug}>{a.title}</a></h3><p>{a.description}</p><a href={'/blog/' + a.slug}>Leer la guía →</a></article>)}</div></section> }
function Projects() { return <section className="m-section"><h2>De las ideas a los proyectos en Scratch</h2><p>Una animación para dar vida a sus personajes. Una historia interactiva con diálogos, escenas y decisiones. Un laberinto para practicar movimiento y colisiones. Un videojuego de plataformas con saltos y escenarios.</p><p>Son ejemplos de la ruta educativa; el proyecto final se adapta a la experiencia y las ideas de cada estudiante.</p></section> }
function RouteCards({ current }) {
  return <section id="rutas" className="m-section">
    <span className="m-label">RUTAS DE APRENDIZAJE</span>
    <h2>{current ? 'Sigue explorando CODIKIDS' : 'Elige qué quiere crear tu hijo'}</h2>
    <div className="m-grid">{learningRoutes.filter(route => route.path !== current).map(route =>
      <article className={`m-card m-route-card m-route-${route.theme || (route.path.includes("scratch")?"scratch":route.path.includes("web")?"web":"robot")}`} key={route.path}>
        <span className="m-route-icon" aria-hidden="true">{route.theme === "gdevelop" ? "GD" : route.path.includes("scratch")?"✦":route.path.includes("web")?"</>":"⚡"}</span><span className="m-label">{route.tag}</span>
        <h3>{route.name}</h3><p>{route.short}</p>
        <a className="m-secondary" href={route.path}>Conoce {route.name} →</a>
        <a href={courseWhatsApp(route.name)} aria-label={'Consultar por WhatsApp sobre ' + route.name}>Consultar por WhatsApp ↗</a>
      </article>)}</div>
  </section>
}
function NewCourse({ course }) {
  const consult = <a className="m-button" href={courseWhatsApp(course.name)}>{course.cta} por WhatsApp ↗</a>
  return <>
    <section className={course.theme === "gdevelop" ? "m-page-head m-gdev-head" : "m-page-head"}><span className="m-label">{course.tag}</span>
      <h1>{course.theme === "gdevelop" ? "Aprende a pensar como desarrollador" : course.name + " para niños"}</h1>{course.firstLevel && <p className="m-label">NIVEL 1 · {course.firstLevel}</p>}<p>{course.intro}</p>{course.theme === "gdevelop" && <div className="m-gdev-metrics"><span><b>08</b> CLASES EN VIVO</span><span><b>45′</b> POR SESIÓN</span><span><b>01</b> PROYECTO PROPIO</span></div>}{consult}
    </section>
    {course.learningGoals && <section className="m-section"><span className="m-label">APRENDER A PENSAR</span><h2>Mucho más que crear videojuegos</h2><div className="m-grid">{course.learningGoals.map(([title, description]) => <article className="m-card" key={title}><h3>{title}</h3><p>{description}</p></article>)}</div><p>En cada clase el estudiante propone una solución, programa al menos una regla y comprueba su funcionamiento con acompañamiento de la docente.</p></section>}
    <section className="m-section"><h2>{course.firstLevel ? "Qué aprenderá en " + course.firstLevel : "Qué aprenderá tu hijo"}</h2><div className="m-grid">
      {course.topics.map(([title, description]) => <article className="m-card" key={title}><h3>{title}</h3><p>{description}</p></article>)}
    </div></section>
    {course.project && <section className="m-section"><span className="m-label">PROYECTO FINAL</span><h2>De sus ideas a un videojuego propio</h2><p>{course.project}</p></section>}
    {course.requirements && <section className="m-section"><h2>¿Qué necesita para empezar?</h2><p>{course.requirements}</p><p>Trabajaremos con programación visual por eventos, sin escribir JavaScript en este nivel. Antes de iniciar, verificamos el acceso y guardado del proyecto.</p></section>}
    <section className="m-section m-banner"><h2>Consulta horarios y requisitos</h2>
      <p>Cuéntanos la edad de tu hijo y qué le gustaría crear. Te orientamos sobre los cupos y lo que necesita para empezar.</p>{consult}
    </section>
    <RouteCards current={course.path}/>
  </>
}
function Home() { return <>
  <CodiHero/>
  <div className="m-creative-ribbon" aria-hidden="true"><span>IMAGINA <i>✦</i> PROGRAMA <i>✦</i> EXPLORA <i>✦</i> CREA <i>✦</i> COMPARTE <i>✦</i> IMAGINA <i>✦</i> PROGRAMA <i>✦</i> EXPLORA <i>✦</i> CREA <i>✦</i> COMPARTE <i>✦</i></span></div>
  <CodiGuide/><RouteShowcase/><ScratchShowcase/><RouteCards/><KitCarousel/>
  <section className="m-section"><span className="m-label">TU RUTA EN SCRATCH</span><h2>Empieza pequeño. Crea cada vez más.</h2><Cards/></section>
  <Method/><Projects/><FamilyReviews/>
  <section className="m-section m-banner m-world-banner"><div><span className="m-label">NUESTRAS FRONTERAS SON LAS IDEAS</span><h2>Nacimos en Ibagué. Aprendemos online.</h2><p>Una academia colombiana para familias que quieren acompañar a sus hijos a crear tecnología, también desde México, Panamá y Estados Unidos.</p><div className="m-international-links"><a href="/programacion-para-ninos-ibague">Conoce CODIKIDS en Ibagué →</a><a href={internationalPath}>Clases internacionales en español →</a></div></div><img src={CODI_IMAGE} alt="" width="720" height="916" loading="lazy"/></section><BlogLinks/>
</> }
function Course() { return <><section className="m-page-head"><span className="m-label">DE PRINCIPIANTE A CREADOR</span><h1>Curso Scratch para niños</h1><p>Una ruta online para niños de 7 a 12 años: Exploradores, Ninja y Maestro. Aprenderán a programar videojuegos, animaciones e historias interactivas con bloques, probar sus ideas y explicar sus decisiones.</p><CTA/></section><section className="m-section"><h2>Tres niveles para avanzar con sentido</h2><p>Cada nivel comprende 8 clases en vivo de 45 minutos. La experiencia previa orienta el punto de entrada; consulta horarios y cupos antes de inscribirte.</p><Cards/></section><Method/><Projects/><FamilyReviews/><FAQ/><RouteCards current="/curso-scratch-para-ninos"/><BlogLinks/></> }
function Ibague() { return <><section className="m-page-head"><span className="m-label">IBAGUÉ, TOLIMA · CLASES ONLINE</span><h1>Programación para niños en Ibagué</h1><p>CODIKIDS nació en Ibagué para acompañar a niños y familias a crear tecnología. Conoce nuestras rutas y consulta cómo participar desde Ibagué o desde otra ciudad.</p><CTA/></section><section className="m-section"><h2>Quién es CODIKIDS</h2><p>Somos una academia virtual de programación infantil. Enseñamos con proyectos y actividades guiadas: tu hijo puede crear videojuegos, animaciones e historias interactivas con Scratch, desarrollar videojuegos 2D en GDevelop, diseñar una página web o explorar cómo funcionan los robots.</p><p>Consulta la modalidad, los horarios y los materiales de la ruta que elijas.</p></section><RouteCards/><BlogLinks/></> }
function International() {
  return <>
    <section className="m-page-head m-intl-head">
      <span className="m-label">DESDE COLOMBIA · PARA FAMILIAS DE OTROS PAÍSES</span>
      <h1>Clases de programación online para niños, en español</h1>
      <p>Desde México, Panamá o Estados Unidos, tu hijo puede aprender a crear tecnología con CODIKIDS. Somos una academia virtual de Colombia: nos encontramos en vivo por Google Meet y cada estudiante construye sus propios proyectos, aprende a pensar y resuelve retos con orientación de la docente.</p>
      <div className="m-intl-facts" aria-label="Modalidad de las clases"><span>En español</span><span>Online y en vivo</span><span>8 clases por nivel de Scratch y Game Dev Lab</span><span>45 minutos por clase</span></div>
      <div className="m-actions"><a className="m-button" href="#paises">Elige tu país y consulta horarios ↗</a><a className="m-secondary" href="/#juegos-scratch">Explora los proyectos de ejemplo →</a></div>
    </section>
    <section id="paises" className="m-section" aria-labelledby="intl-countries-title">
      <span className="m-label">TE ACOMPAÑAMOS DESDE DONDE ESTÉS</span><h2 id="intl-countries-title">Encuentra información para tu familia</h2>
      <div className="m-grid">{internationalCountries.map(item => <article className="m-card m-intl-country" key={item.country}>
        <span className="m-intl-code" aria-hidden="true">{item.code}</span><h3>{item.title}</h3><p>{item.detail}</p><p>{item.schedule}</p>
        <a className="m-button" href={internationalWhatsApp(item.country)}>Consultar desde {item.country} ↗</a>
      </article>)}</div>
    </section>
    <section className="m-section"><span className="m-label">PROGRAMACIÓN QUE SE CONVIERTE EN CREACIÓN</span><h2>¿Qué ruta puede elegir tu hijo?</h2><div className="m-grid">
      <article className="m-card m-intl-country"><h3>Scratch · Exploradores, Ninja y Maestro</h3><p>Construye videojuegos, animaciones e historias interactivas mediante bloques. Son tres niveles progresivos de 8 clases de 45 minutos; Exploradores empieza desde cero y el punto de entrada se ajusta a la experiencia.</p><a href="/curso-scratch-para-ninos">Ver los tres niveles →</a></article>
      <article className="m-card m-intl-country"><h3>Game Dev Lab · GDevelop</h3><p>En 8 clases de 45 minutos, desarrolla la lógica y la resolución de problemas con eventos, condiciones y acciones en un videojuego 2D. Es una ruta independiente, con programación visual.</p><a href="/curso-gdevelop-para-ninos">Descubrir Game Dev Lab →</a></article>
      <article className="m-card m-intl-country"><h3>Otras rutas de creación</h3><p>Explora la creación de páginas web y los principios de robótica. Consulta qué ruta, materiales y horarios son más adecuados para su edad e intereses.</p><a href="/curso-creacion-paginas-web-para-ninos">Creación web →</a><a href="/principios-de-robotica-para-ninos">Principios de Robótica →</a></article>
    </div></section>
    <Method/>
    <section className="m-section"><h2>Preguntas frecuentes de familias internacionales</h2>
      {[
        ['¿Las clases se imparten en español?', 'Sí. Las explicaciones, actividades guiadas y conversaciones con la docente se realizan en español.'],
        ['¿Necesita instalar programas o comprar materiales?', 'Para empezar recomendamos un computador con teclado, conexión a internet y acceso a Google Meet. Scratch y GDevelop tienen opciones de editor en navegador; revisamos los requisitos de la ruta elegida y el acceso antes de iniciar. Para menores, un adulto puede acompañar la configuración.'],
        ['¿Cómo coordinamos el horario?', 'Escríbenos con tu ciudad o zona horaria, edad del estudiante y disponibilidad. Revisamos los cupos y confirmamos un horario contigo en tu hora local.'],
        ['¿Cómo se realiza la inscripción desde otro país?', 'Te orientamos por WhatsApp sobre el nivel adecuado, la tarifa internacional, la forma de pago disponible y el importe total antes de confirmar. No es necesario estar físicamente en Colombia.'],
      ].map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </section>
    <section className="m-section m-banner"><h2>Estemos donde estemos, aprendemos creando</h2><p>Dinos desde qué país nos escribes, la edad de tu hijo y qué sueña construir. Te ayudamos a elegir una ruta y revisar horarios y requisitos.</p><a className="m-button" href="#paises">Consultar según mi país ↗</a></section>
  </>
}
export default function PublicSite({ path = '/' }) {
  const article = articles.find(a => '/blog/' + a.slug === path)
  const known = pages[path]
  const course = newCourses.find(item => item.path === path)
  return <div className={path === '/' ? 'marketing m-home' : course?.theme === "gdevelop" ? "marketing m-gdevelop-route" : 'marketing'}><a className="m-skip" href="#contenido">Saltar al contenido</a><SiteHeader path={path}/><main id="contenido">{path !== '/' && <nav className="m-crumb" aria-label="Ruta de navegación"><a href="/">Inicio</a> / {article && <><a href="/blog">Blog</a> / </>}{article?.title || course?.name || (path === '/blog' ? 'Blog' : path === '/comparte-tu-experiencia' ? 'Comparte tu experiencia' : path === internationalPath ? 'Clases internacionales' : path.includes('ibague') ? 'Ibagué' : known ? 'Curso Scratch' : 'Página no encontrada')}</nav>}{path === '/' ? <Home/> : path === '/comparte-tu-experiencia' ? <ReviewForm/> : course ? <NewCourse course={course}/> : path === '/curso-scratch-para-ninos' ? <Course/> : path === '/programacion-para-ninos-ibague' ? <Ibague/> : path === internationalPath ? <International/> : path === '/blog' ? <><section className="m-page-head"><h1>Blog de programación para niños</h1><p>Guías de CODIKIDS para elegir una ruta y acompañar los primeros proyectos.</p></section><BlogLinks/></> : article ? <><article className="m-article"><span className="m-label">GUÍA PARA FAMILIAS · CODIKIDS</span><h1>{article.title}</h1><p className="m-lead">{article.description}</p><p className="m-small">Equipo CODIKIDS · Actualizado el {article.updatedAt ? new Date(article.updatedAt+'T12:00:00Z').toLocaleDateString('es-CO',{day:'numeric',month:'long',year:'numeric',timeZone:'America/Bogota'}) : '5 de octubre de 2026'}</p>{article.sections.map(([t, p, fuente]) => <section key={t}><h2>{t}</h2><p>{p}</p>{fuente && <a className="m-small" href={fuente} target="_blank" rel="noopener noreferrer">Consultar la guía oficial ↗</a>}</section>)}<section><h2>Fuentes y lectura adicional</h2><ul>{article.sources.map(([t, url]) => <li key={url}><a href={url}>{t} ↗</a></li>)}</ul></section><a className="m-secondary" href="/curso-scratch-para-ninos">Conoce el curso Scratch de CODIKIDS →</a></article><BlogLinks current={article.slug}/></> : <section className="m-page-head"><h1>Página no encontrada</h1><p>Esta dirección no corresponde a una página de CODIKIDS.</p><a className="m-button" href="/">Volver al inicio</a></section>}{known && !course && path !== '/comparte-tu-experiencia' && path !== internationalPath && <section className="m-section m-banner"><h2>Empecemos por las ideas de tu hijo</h2><p>Cuéntanos su edad y experiencia. Te orientamos sobre el nivel, los horarios y la inscripción.</p><CTA/></section>}</main><footer className="m-footer"><div><BrandLogo footer/><p>Academia online nacida en Ibagué, Colombia.</p><a href="https://codikids-app.vercel.app">codikids-app.vercel.app</a></div><nav aria-label="Enlaces del pie de página">{learningRoutes.map(route => <a key={route.path} href={route.path}>{route.name}</a>)}<a href="/programacion-para-ninos-ibague">Programación en Ibagué</a><a href={internationalPath}>Clases internacionales</a><a href="/blog">Blog para familias</a><a href="/entrar">Acceso estudiantes</a></nav><div><a href={whatsapp}>WhatsApp: +57 319 357 9832</a><a href="mailto:codikidspro@gmail.com">codikidspro@gmail.com</a><p>© 2026 CODIKIDS</p></div></footer></div>
}
