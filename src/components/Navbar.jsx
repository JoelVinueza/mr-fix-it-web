import { useEffect, useRef, useState } from 'react'
import Logo from './Logo.jsx'

const mainLinks = [
  ['Misión y visión', '#mision-vision'],
  ['Valores', '#valores'],
  ['Cultura FISH', '#cultura'],
  ['Organigrama', '#organigrama'],
  ['Evaluación 270°', '#evaluacion'],
]

const documentLinks = [
  ['Inducción general', '#induccion'],
  ['Inducción específica', '#induccion-especifica'],
  ['Manuales y protocolos', '#manuales'],
  ['Entrega de dotación', '#entrega-dotacion'],
  ['Plan Integral de Bienestar', '#plan-bienestar'],
  ['Plan Integral de Formación', '#plan-formacion'],
]

function Arrow({ diagonal = false }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="icon">
      {diagonal ? <path d="M7 17 17 7M8 7h9v9" /> : <path d="M4 12h16M14 6l6 6-6 6" />}
    </svg>
  )
}

function Chevron({ open }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: open ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 180ms ease' }}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [documentsOpen, setDocumentsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)
  const dropdownRef = useRef(null)
  const dropdownButtonRef = useRef(null)
  const burgerRef = useRef(null)

  function closeMenus() {
    setMobileOpen(false)
    setDocumentsOpen(false)
  }

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY
      setScrolled(y > 24)
      if (mobileOpen || documentsOpen || y < 120) {
        setHidden(false)
      } else if (Math.abs(y - lastY.current) > 5) {
        setHidden(y > lastY.current)
      }
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [mobileOpen, documentsOpen])

  useEffect(() => {
    function onPointerDown(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDocumentsOpen(false)
      }
    }
    function onKeyDown(event) {
      if (event.key !== 'Escape') return
      if (documentsOpen) dropdownButtonRef.current?.focus()
      else if (mobileOpen) burgerRef.current?.focus()
      closeMenus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [documentsOpen, mobileOpen])

  useEffect(() => {
    if (!mobileOpen) return undefined
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = oldOverflow }
  }, [mobileOpen])

  return (
    <header className={['navbar', scrolled && 'is-scrolled', hidden && 'is-hidden', mobileOpen && 'is-menu-open'].filter(Boolean).join(' ')}>
      <nav className="navbar__inner" aria-label="Navegación principal">
        <a className="navbar__brand" href="#mision-vision" onClick={closeMenus} aria-label="Mr. Fix-it, ir a Misión y visión"><Logo /></a>
        <ul className="navbar__links">
          {mainLinks.map(([label, href]) => (
            <li key={href}><a className="navbar__link" href={href} onClick={() => setDocumentsOpen(false)}>{label}</a></li>
          ))}
          <li className="navbar__dropdown" ref={dropdownRef}>
            <button ref={dropdownButtonRef} className="navbar__link navbar__dropdown-trigger" type="button" aria-expanded={documentsOpen} aria-controls="navbar-documents" onClick={() => { setDocumentsOpen(value => !value); setHidden(false) }}>
              Documentos <Chevron open={documentsOpen} />
            </button>
            <div id="navbar-documents" className={`navbar__dropdown-menu ${documentsOpen ? 'is-open' : ''}`} inert={!documentsOpen}>
              {documentLinks.map(([label, href]) => (
                <a key={href} href={href} onClick={() => setDocumentsOpen(false)}>{label}<Arrow diagonal /></a>
              ))}
            </div>
          </li>
        </ul>
        <a className="btn btn--primary btn--sm navbar__cta" href="#evaluacion" onClick={closeMenus}>Evaluación 270° <Arrow diagonal /></a>
        <button ref={burgerRef} className={`navbar__burger ${mobileOpen ? 'is-open' : ''}`} type="button" aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={mobileOpen} aria-controls="menu-movil" onClick={() => { setMobileOpen(value => !value); setDocumentsOpen(false); setHidden(false) }}><span /><span /></button>
      </nav>
      <div id="menu-movil" className={`navbar__mobile ${mobileOpen ? 'is-open' : ''}`} aria-hidden={!mobileOpen} inert={!mobileOpen}>
        <div className="navbar__mobile-inner">
          <p className="navbar__mobile-eyebrow">Explora Mr. Fix-it</p>
          <ul>
            {mainLinks.map(([label, href], index) => <li key={href} style={{ '--menu-index': index }}><a href={href} onClick={closeMenus}><span>{label}</span><Arrow diagonal /></a></li>)}
          </ul>
          <p className="navbar__mobile-eyebrow navbar__mobile-section-title">Documentos</p>
          <ul>
            {documentLinks.map(([label, href], index) => <li key={href} style={{ '--menu-index': index + mainLinks.length }}><a href={href} onClick={closeMenus}><span>{label}</span><Arrow diagonal /></a></li>)}
          </ul>
          <a className="btn btn--primary navbar__mobile-cta" href="#evaluacion" onClick={closeMenus}>Evaluación 270° <Arrow /></a>
          <p className="navbar__mobile-note">Medellín, Colombia</p>
        </div>
      </div>
    </header>
  )
}
