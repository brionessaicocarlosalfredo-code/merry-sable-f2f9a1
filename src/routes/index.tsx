import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'

export const Route = createFileRoute('/')({
  component: FastFruitbHome,
})

// ── SVG Icons ──────────────────────────────────────────────────────────────

function IconLeaf() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/>
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
    </svg>
  )
}

function IconZap() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  )
}

function IconHeart() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
  )
}

function IconStar() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  )
}

function IconArrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"/>
      <polyline points="12 5 19 12 12 19"/>
    </svg>
  )
}

function IconInstagram() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  )
}

function IconTikTok() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.77a8.16 8.16 0 004.77 1.52V6.82a4.85 4.85 0 01-1-.13z"/>
    </svg>
  )
}

// ── Fruit SVG Illustrations ─────────────────────────────────────────────────

function MangoIllustration({ size = 120 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
      <ellipse cx="60" cy="65" rx="38" ry="45" fill="#f5a623"/>
      <ellipse cx="60" cy="62" rx="32" ry="40" fill="#f4c842"/>
      <ellipse cx="48" cy="52" rx="8" ry="12" fill="rgba(255,255,255,0.25)"/>
      <path d="M60 20 Q65 8 60 2 Q58 8 60 20Z" fill="#2d8c4e" strokeWidth="0"/>
      <ellipse cx="62" cy="15" rx="6" ry="3" fill="#1d5c35" transform="rotate(-30 62 15)"/>
    </svg>
  )
}

function OrangeIllustration({ size = 100 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="52" r="40" fill="#f4803c"/>
      <circle cx="50" cy="50" r="36" fill="#f5a05a"/>
      <line x1="50" y1="14" x2="50" y2="86" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5"/>
      <line x1="14" y1="50" x2="86" y2="50" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5"/>
      <line x1="22" y1="22" x2="78" y2="78" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5"/>
      <line x1="78" y1="22" x2="22" y2="78" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5"/>
      <circle cx="50" cy="50" r="8" fill="#f4803c"/>
      <path d="M50 12 Q54 4 50 0 Q48 4 50 12Z" fill="#2d8c4e"/>
    </svg>
  )
}

function BlueberryIllustration({ size = 90 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 90 90" fill="none">
      <circle cx="30" cy="55" r="20" fill="#4a2c8a"/>
      <circle cx="30" cy="55" r="17" fill="#6b3fa0"/>
      <circle cx="30" cy="48" r="5" fill="rgba(255,255,255,0.15)"/>
      <circle cx="55" cy="50" r="22" fill="#3d2272"/>
      <circle cx="55" cy="50" r="19" fill="#5a2fa8"/>
      <circle cx="55" cy="43" r="6" fill="rgba(255,255,255,0.12)"/>
      <circle cx="42" cy="68" r="16" fill="#4a2c8a"/>
      <circle cx="42" cy="68" r="13" fill="#6040b0"/>
      <path d="M30 35 Q32 28 30 24 Q29 28 30 35Z" fill="#2d8c4e"/>
      <path d="M55 28 Q57 21 55 17 Q54 21 55 28Z" fill="#2d8c4e"/>
    </svg>
  )
}

function LimeSliceIllustration({ size = 70 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 70 70" fill="none">
      <circle cx="35" cy="35" r="33" fill="#8dc63f"/>
      <circle cx="35" cy="35" r="28" fill="#a8d94f"/>
      <circle cx="35" cy="35" r="23" fill="#c5ea6f"/>
      <line x1="35" y1="7" x2="35" y2="63" stroke="rgba(0,80,0,0.2)" strokeWidth="1.5"/>
      <line x1="7" y1="35" x2="63" y2="35" stroke="rgba(0,80,0,0.2)" strokeWidth="1.5"/>
      <line x1="15" y1="15" x2="55" y2="55" stroke="rgba(0,80,0,0.15)" strokeWidth="1.5"/>
      <line x1="55" y1="15" x2="15" y2="55" stroke="rgba(0,80,0,0.15)" strokeWidth="1.5"/>
    </svg>
  )
}

function PineappleIllustration({ size = 130 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 130 160" fill="none">
      {/* body */}
      <ellipse cx="65" cy="105" rx="38" ry="48" fill="#f5c842"/>
      {/* texture diamonds */}
      {[0,1,2,3,4].map(row =>
        [0,1,2,3].map(col => {
          const x = 35 + col * 19 + (row % 2 === 1 ? 9 : 0)
          const y = 68 + row * 22
          return (
            <path key={`${row}-${col}`}
              d={`M${x},${y-8} L${x+9},${y} L${x},${y+8} L${x-9},${y}Z`}
              fill={`rgba(200,150,0,${0.2 + (row+col)*0.04})`}
            />
          )
        })
      )}
      {/* leaves */}
      <path d="M65 57 Q50 30 55 10 Q65 25 65 57Z" fill="#2d8c4e"/>
      <path d="M65 57 Q80 28 75 8 Q65 23 65 57Z" fill="#1d5c35"/>
      <path d="M65 57 Q40 35 30 18 Q50 30 65 57Z" fill="#3a9e5e"/>
      <path d="M65 57 Q90 33 100 16 Q80 28 65 57Z" fill="#2d8c4e"/>
      <path d="M65 57 Q55 20 65 2 Q70 18 65 57Z" fill="#8dc63f"/>
    </svg>
  )
}

// ── Nav ──────────────────────────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        transition: 'background 0.4s, backdrop-filter 0.4s, box-shadow 0.4s',
        background: scrolled ? 'rgba(15, 42, 26, 0.97)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        boxShadow: scrolled ? '0 1px 30px rgba(0,0,0,0.2)' : 'none',
      }}
    >
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '1rem 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <a href="#" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{
            width: 36, height: 36,
            background: 'var(--ff-lime)',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.1rem',
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--ff-green-deep)">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
            </svg>
          </div>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            fontSize: '1.1rem',
            color: 'var(--ff-cream)',
            letterSpacing: '-0.02em',
          }}>
            Fast<span style={{ color: 'var(--ff-lime)' }}>Fruitb</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}
          className="hidden md:flex">
          {['La Ciencia', 'Productos', 'Nosotros', 'Contacto'].map(label => (
            <a key={label} href="#" className="nav-link">{label}</a>
          ))}
        </nav>

        <a href="#productos" className="btn-primary hidden md:inline-flex"
          style={{ padding: '0.6rem 1.4rem', fontSize: '0.75rem' }}>
          Comprar Ahora <IconArrow />
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--ff-cream)', padding: '0.25rem',
          }}
          className="md:hidden"
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {menuOpen
              ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
              : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>
            }
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: 'var(--ff-green-deep)',
          padding: '1rem 2rem 2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
        }}>
          {['La Ciencia', 'Productos', 'Nosotros', 'Contacto'].map(label => (
            <a key={label} href="#" className="nav-link" onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a href="#productos" className="btn-primary" style={{ textAlign: 'center', marginTop: '0.5rem' }}
            onClick={() => setMenuOpen(false)}>
            Comprar Ahora
          </a>
        </div>
      )}
    </header>
  )
}

// ── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section style={{
      minHeight: '100vh',
      background: 'linear-gradient(145deg, var(--ff-green-deep) 0%, #1a4a2a 50%, #0a2015 100%)',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      overflow: 'hidden',
      paddingTop: '5rem',
    }}>
      {/* Background decorations */}
      <div style={{
        position: 'absolute', top: '-10%', right: '-5%',
        width: '55vw', height: '55vw',
        background: 'radial-gradient(circle, rgba(141,198,63,0.12) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
      }}/>
      <div style={{
        position: 'absolute', bottom: '-5%', left: '30%',
        width: '30vw', height: '30vw',
        background: 'radial-gradient(circle, rgba(245,208,32,0.08) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
      }}/>

      {/* Rotating ring decoration */}
      <div style={{
        position: 'absolute', top: '15%', right: '8%',
        width: 400, height: 400,
        border: '1px solid rgba(141,198,63,0.15)',
        borderRadius: '50%',
        pointerEvents: 'none',
      }} className="spin-slow"/>
      <div style={{
        position: 'absolute', top: '20%', right: '13%',
        width: 300, height: 300,
        border: '1px dashed rgba(141,198,63,0.1)',
        borderRadius: '50%',
        pointerEvents: 'none',
      }}/>

      <div style={{
        maxWidth: 1200, margin: '0 auto',
        padding: '4rem 2rem',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '4rem',
        alignItems: 'center',
        width: '100%',
        position: 'relative',
        zIndex: 1,
      }} className="hero-grid">
        {/* Left copy */}
        <div>
          <div className="fade-up" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: 'rgba(141,198,63,0.15)',
            border: '1px solid rgba(141,198,63,0.3)',
            borderRadius: 999,
            padding: '0.4rem 1rem',
            marginBottom: '1.5rem',
          }}>
            <span style={{ color: 'var(--ff-lime)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              100% Pura Fruta
            </span>
          </div>

          <h1 className="fade-up delay-100" style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            lineHeight: 1.05,
            color: 'var(--ff-cream)',
            margin: '0 0 1.5rem',
            letterSpacing: '-0.03em',
          }}>
            Energía<br/>
            <span style={{ color: 'var(--ff-lime)' }}>Natural</span><br/>
            en cada sorbo
          </h1>

          <p className="fade-up delay-200" style={{
            color: 'rgba(253,246,227,0.7)',
            fontSize: '1.1rem',
            lineHeight: 1.7,
            maxWidth: 440,
            marginBottom: '2.5rem',
          }}>
            "Creamos Fast Fruitb para que llevar una vida acelerada no signifique sacrificar lo que te nutre. Fruta real, sin atajos."
          </p>

          <div className="fade-up delay-300" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#productos" className="btn-primary">
              Comprar Ahora <IconArrow />
            </a>
            <a href="#ciencia" className="btn-outline">
              Descubrir más
            </a>
          </div>

          {/* Stats row */}
          <div className="fade-up delay-400" style={{
            display: 'flex', gap: '2.5rem',
            marginTop: '3rem',
            paddingTop: '2rem',
            borderTop: '1px solid rgba(255,255,255,0.1)',
          }}>
            {[
              { value: '0g', label: 'Azúcar añadida' },
              { value: '100%', label: 'Fruta natural' },
              { value: '47k', label: 'Clientes felices' },
            ].map(stat => (
              <div key={stat.label}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 900,
                  fontSize: '1.75rem',
                  color: 'var(--ff-yellow)',
                  lineHeight: 1,
                }}>
                  {stat.value}
                </div>
                <div style={{ color: 'rgba(253,246,227,0.55)', fontSize: '0.8rem', marginTop: '0.3rem' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: fruit illustrations */}
        <div style={{ position: 'relative', height: 500, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* Big bottle/drink visual represented as an elegant shape */}
          <div style={{
            width: 200, height: 360,
            background: 'linear-gradient(160deg, rgba(141,198,63,0.3) 0%, rgba(15,42,26,0.8) 100%)',
            border: '1px solid rgba(141,198,63,0.3)',
            borderRadius: '100px 100px 60px 60px',
            backdropFilter: 'blur(8px)',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 40px 80px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
          }} className="fade-up delay-200">
            {/* Label area */}
            <div style={{
              width: '78%',
              background: 'var(--ff-yellow)',
              borderRadius: 12,
              padding: '1.25rem 1rem',
              textAlign: 'center',
            }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 900,
                fontSize: '0.95rem',
                color: 'var(--ff-green-deep)',
                lineHeight: 1.1,
              }}>
                Fast<br/>Fruitb
              </div>
              <div style={{ width: '100%', height: 1, background: 'var(--ff-green-deep)', margin: '0.5rem 0', opacity: 0.3 }}/>
              <MangoIllustration size={60} />
              <div style={{ fontSize: '0.6rem', fontWeight: 600, color: 'var(--ff-green-deep)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Tropical Burst
              </div>
            </div>

            {/* Bottle cap */}
            <div style={{
              position: 'absolute',
              top: -18, left: '50%', transform: 'translateX(-50%)',
              width: 60, height: 24,
              background: 'var(--ff-lime)',
              borderRadius: '8px 8px 0 0',
            }}/>
          </div>

          {/* Floating fruits */}
          <div style={{ position: 'absolute', top: '5%', right: '5%' }} className="float-anim">
            <PineappleIllustration size={90} />
          </div>
          <div style={{ position: 'absolute', bottom: '12%', right: '0%' }} className="float-anim-delay">
            <OrangeIllustration size={75} />
          </div>
          <div style={{ position: 'absolute', top: '20%', left: '5%' }} className="float-anim-slow">
            <LimeSliceIllustration size={60} />
          </div>
          <div style={{ position: 'absolute', bottom: '5%', left: '8%' }} className="float-anim">
            <MangoIllustration size={70} />
          </div>
          <div style={{ position: 'absolute', bottom: '35%', right: '-2%' }} className="float-anim-delay">
            <BlueberryIllustration size={55} />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
        opacity: 0.5,
      }}>
        <div style={{ color: 'var(--ff-cream)', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Desliza</div>
        <div style={{
          width: 1, height: 40,
          background: 'linear-gradient(to bottom, var(--ff-lime), transparent)',
          animation: 'fadeUp 1.5s ease-in-out infinite alternate',
        }}/>
      </div>
    </section>
  )
}

// ── Marquee strip ─────────────────────────────────────────────────────────────

function MarqueeStrip() {
  const items = [
    'Sin azúcar añadida', 'Vegano', 'Sin gluten', 'Hecho en México',
    'Prensado en frío', 'Sin conservadores', 'Keto-friendly', 'Alto en vitamina C',
    'Sin gluten', 'Paleo', 'Sin soja', 'Sin lácteos',
  ]

  return (
    <div style={{
      background: 'var(--ff-lime)',
      padding: '0.875rem 0',
      overflow: 'hidden',
      borderTop: '2px solid var(--ff-green-mid)',
      borderBottom: '2px solid var(--ff-green-mid)',
    }}>
      <div className="marquee-track">
        {[...items, ...items].map((item, i) => (
          <span key={i} style={{
            display: 'inline-flex', alignItems: 'center', gap: '1rem',
            paddingRight: '3rem',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '0.75rem',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: 'var(--ff-green-deep)',
            whiteSpace: 'nowrap',
          }}>
            {item}
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--ff-green-deep)', opacity: 0.4, flexShrink: 0 }}/>
          </span>
        ))}
      </div>
    </div>
  )
}

// ── Benefits ─────────────────────────────────────────────────────────────────

const benefits = [
  {
    icon: <IconZap />,
    title: 'Rendimiento Máximo',
    desc: 'Electrolitos naturales y azúcares de fruta de absorción rápida para cuando más lo necesitas — antes, durante o después del ejercicio.',
    accent: '#f5d020',
    bg: 'var(--ff-green-deep)',
  },
  {
    icon: <IconLeaf />,
    title: 'Recuperación Nocturna',
    desc: 'Antioxidantes y vitaminas que trabajan mientras descansas, para que amanezcas listo para el siguiente round.',
    accent: 'var(--ff-lime)',
    bg: '#1a4a2e',
  },
  {
    icon: <IconHeart />,
    title: 'Bienestar Diario',
    desc: 'La hidratación y micronutrientes que tu cuerpo reclama cada día, en un formato delicioso que te va a gustar tomar.',
    accent: '#f4803c',
    bg: '#0f2a1a',
  },
]

function Benefits() {
  return (
    <section id="ciencia" style={{ background: 'var(--ff-cream)', padding: '6rem 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div style={{
            display: 'inline-block',
            background: 'rgba(45,140,78,0.1)',
            color: 'var(--ff-green-bright)',
            borderRadius: 999,
            padding: '0.4rem 1rem',
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: '1rem',
          }}>
            La Ciencia detrás
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            color: 'var(--ff-green-deep)',
            margin: 0,
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
          }}>
            Diseñado para tu ritmo de vida
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
        }}>
          {benefits.map((b, i) => (
            <div key={i} className="benefit-card" style={{ background: b.bg }}>
              <div style={{
                width: 44, height: 44,
                borderRadius: 12,
                background: b.accent,
                color: 'var(--ff-green-deep)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '1.5rem',
              }}>
                {b.icon}
              </div>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '1.15rem',
                color: 'var(--ff-cream)',
                margin: '0 0 0.75rem',
                letterSpacing: '-0.02em',
              }}>
                {b.title}
              </h3>
              <p style={{
                color: 'rgba(253,246,227,0.65)',
                lineHeight: 1.7,
                fontSize: '0.9rem',
                margin: 0,
              }}>
                {b.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Products ─────────────────────────────────────────────────────────────────

const flavorColors: Record<string, { bg: string; accent: string; text: string }> = {
  tropical: { bg: 'linear-gradient(135deg, #fff8e1 0%, #ffe0b2 100%)', accent: '#f5a623', text: '#8a5500' },
  citrus:   { bg: 'linear-gradient(135deg, #fff3e0 0%, #ffccbc 100%)', accent: '#f4803c', text: '#7a3000' },
  berry:    { bg: 'linear-gradient(135deg, #f3e5f5 0%, #e1bee7 100%)', accent: '#6b3fa0', text: '#3a0060' },
}

const fruitIllustrations: Record<string, React.ReactNode> = {
  tropical: <PineappleIllustration size={120} />,
  citrus:   <OrangeIllustration size={110} />,
  berry:    <BlueberryIllustration size={100} />,
}

function Products() {
  const productList = [
    {
      id: 1, name: 'Tropical Burst', flavor: 'tropical', badge: 'Más vendido',
      shortDescription: 'Mango · Piña · Maracuyá',
      price: 59,
      desc: 'Una explosión tropical de frutas prensadas en frío, rica en vitamina C y potasio natural.',
    },
    {
      id: 2, name: 'Citrus Rush', flavor: 'citrus', badge: 'Nuevo',
      shortDescription: 'Naranja roja · Toronja · Yuzu',
      price: 59,
      desc: 'Energía vibrante de cítricos selectos. El arranque perfecto para tus mañanas más intensas.',
    },
    {
      id: 3, name: 'Berry Bliss', flavor: 'berry',
      shortDescription: 'Arándano · Grosella · Açaí',
      price: 65,
      desc: 'Profunda carga antioxidante con sabor intenso a frutos del bosque. Ideal para la recuperación.',
    },
  ]

  return (
    <section id="productos" style={{
      background: 'var(--ff-green-deep)',
      padding: '6rem 2rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* BG decoration */}
      <div style={{
        position: 'absolute', top: '-20%', left: '-10%',
        width: '60vw', height: '60vw',
        background: 'radial-gradient(circle, rgba(141,198,63,0.06) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none',
      }}/>

      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{
              display: 'inline-block',
              background: 'rgba(141,198,63,0.15)',
              color: 'var(--ff-lime)',
              borderRadius: 999,
              padding: '0.4rem 1rem',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '1rem',
            }}>
              Nuestros sabores
            </div>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 900,
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              color: 'var(--ff-cream)',
              margin: 0,
              letterSpacing: '-0.03em',
            }}>
              Elige tu favorito
            </h2>
          </div>
          <a href="#" className="btn-outline" style={{ alignSelf: 'flex-end' }}>
            Ver catálogo completo <IconArrow />
          </a>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}>
          {productList.map(product => {
            const colors = flavorColors[product.flavor]
            return (
              <div key={product.id} className="product-card" style={{ position: 'relative' }}>
                {product.badge && (
                  <div style={{
                    position: 'absolute', top: '1rem', left: '1rem', zIndex: 2,
                    background: colors.accent,
                    color: 'white',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '0.65rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    padding: '0.3rem 0.75rem',
                    borderRadius: 999,
                  }}>
                    {product.badge}
                  </div>
                )}

                {/* Illustration area */}
                <div style={{
                  background: colors.bg,
                  height: 220,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}>
                  <div className="float-anim">
                    {fruitIllustrations[product.flavor]}
                  </div>
                  <div style={{
                    position: 'absolute',
                    bottom: 0, left: 0, right: 0,
                    height: 40,
                    background: 'linear-gradient(to top, white, transparent)',
                  }}/>
                </div>

                {/* Info */}
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ fontSize: '0.75rem', color: colors.accent, fontWeight: 600, marginBottom: '0.35rem' }}>
                    {product.shortDescription}
                  </div>
                  <h3 style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '1.2rem',
                    margin: '0 0 0.5rem',
                    color: 'var(--ff-green-deep)',
                    letterSpacing: '-0.02em',
                  }}>
                    {product.name}
                  </h3>
                  <p style={{ color: '#5a7a62', fontSize: '0.875rem', lineHeight: 1.6, margin: '0 0 1.25rem' }}>
                    {product.desc}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <span style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 900,
                        fontSize: '1.5rem',
                        color: 'var(--ff-green-deep)',
                      }}>
                        ${product.price}
                      </span>
                      <span style={{ color: '#7a9a82', fontSize: '0.8rem', marginLeft: '0.25rem' }}>MXN</span>
                    </div>
                    <button style={{
                      background: 'var(--ff-green-deep)',
                      color: 'var(--ff-cream)',
                      border: 'none',
                      borderRadius: 999,
                      padding: '0.6rem 1.25rem',
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '0.75rem',
                      cursor: 'pointer',
                      letterSpacing: '0.04em',
                      transition: 'background 0.2s, transform 0.2s',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLButtonElement).style.background = colors.accent
                      ;(e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.04)'
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLButtonElement).style.background = 'var(--ff-green-deep)'
                      ;(e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'
                    }}>
                      Agregar
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ── Certifications ────────────────────────────────────────────────────────────

const certs = [
  { label: 'Vegano', icon: '🌿' },
  { label: 'Sin Gluten', icon: '🌾' },
  { label: 'Sin Lácteos', icon: '🥛' },
  { label: 'Sin Soja', icon: '🫘' },
  { label: 'Hecho en México', icon: '🇲🇽' },
  { label: 'Keto-Friendly', icon: '⚡' },
  { label: 'Paleo', icon: '🍖' },
]

function Certifications() {
  return (
    <section style={{ background: 'var(--ff-cream-dark)', padding: '4rem 2rem' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', textAlign: 'center' }}>
        <p style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: '0.75rem',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: 'var(--ff-text-light)',
          marginBottom: '2rem',
        }}>
          Certificaciones y valores
        </p>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '1rem',
        }}>
          {certs.map(c => (
            <div key={c.label} style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'white',
              borderRadius: 16,
              padding: '1.25rem 1.5rem',
              border: '1px solid rgba(15,42,26,0.08)',
              minWidth: 100,
              transition: 'transform 0.2s, box-shadow 0.2s',
              cursor: 'default',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'
              ;(e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 24px rgba(15,42,26,0.12)'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'
              ;(e.currentTarget as HTMLDivElement).style.boxShadow = 'none'
            }}>
              <div style={{ fontSize: '1.75rem', lineHeight: 1 }}>{c.icon}</div>
              <div style={{
                fontSize: '0.72rem',
                fontWeight: 600,
                color: 'var(--ff-green-mid)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                textAlign: 'center',
              }}>
                {c.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Testimonials ──────────────────────────────────────────────────────────────

const testimonials = [
  {
    name: 'Valentina Cruz',
    role: 'Triatleta amateur',
    review: 'Lo llevo en cada entrenamiento. El Tropical Burst me da justo la energía que necesito sin caídas de glucosa. Ya no me imagino sin él.',
    rating: 5,
    initials: 'VC',
    color: '#f5a623',
  },
  {
    name: 'Diego Solano',
    role: 'Diseñador gráfico',
    review: 'Soy muy desconfiado con estas bebidas, pero el Citrus Rush me convenció desde el primer sorbo. Ingredientes reales, sabor increíble.',
    rating: 5,
    initials: 'DS',
    color: '#f4803c',
  },
  {
    name: 'Mariana Ibáñez',
    role: 'Nutrióloga',
    review: 'Como nutrióloga soy muy exigente. Fast Fruitb cumple: sin azúcares añadidos, ingredientes reales y una lista limpia. Lo recomiendo a mis pacientes.',
    rating: 5,
    initials: 'MI',
    color: '#6b3fa0',
  },
  {
    name: 'Rodrigo Méndez',
    role: 'Emprendedor',
    review: 'Entre juntas y viajes, necesito algo rápido y que me mantenga activo. Berry Bliss es mi compañero de toda la semana.',
    rating: 5,
    initials: 'RM',
    color: '#2d8c4e',
  },
  {
    name: 'Sofía Herrera',
    role: 'Estudiante de medicina',
    review: 'Las noches de estudio son mucho más llevaderas con Tropical Burst. Nada de cafeína artificial, solo fruta pura. Perfecto.',
    rating: 5,
    initials: 'SH',
    color: '#f5d020',
  },
  {
    name: 'Carlos Ávila',
    role: 'Personal trainer',
    review: 'Lo recomiendo a todos mis clientes como hidratación post-entreno. Resultados visibles en recuperación desde la primera semana.',
    rating: 5,
    initials: 'CA',
    color: '#f4803c',
  },
]

function Testimonials() {
  return (
    <section style={{ background: 'var(--ff-cream)', padding: '6rem 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div style={{
            display: 'inline-block',
            background: 'rgba(45,140,78,0.1)',
            color: 'var(--ff-green-bright)',
            borderRadius: 999,
            padding: '0.4rem 1rem',
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: '1rem',
          }}>
            Lo que dicen nuestros clientes
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            color: 'var(--ff-green-deep)',
            margin: 0,
            letterSpacing: '-0.03em',
          }}>
            47,000+ fans de la fruta
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.25rem',
        }}>
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card">
              {/* Stars */}
              <div style={{ display: 'flex', gap: '2px', marginBottom: '1rem', color: '#f5a623' }}>
                {Array.from({ length: t.rating }).map((_, s) => <IconStar key={s} />)}
              </div>

              <p style={{
                color: '#2a4a32',
                fontSize: '0.9rem',
                lineHeight: 1.7,
                margin: '0 0 1.5rem',
                fontStyle: 'italic',
              }}>
                "{t.review}"
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: t.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  flexShrink: 0,
                }}>
                  {t.initials}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--ff-green-deep)' }}>{t.name}</div>
                  <div style={{ fontSize: '0.78rem', color: '#7a9a82' }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── CTA Banner ────────────────────────────────────────────────────────────────

function CTABanner() {
  return (
    <section style={{
      background: 'linear-gradient(135deg, var(--ff-lime) 0%, #a8d94f 100%)',
      padding: '5rem 2rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: '-40%', right: '-10%',
        width: '60vw', height: '60vw',
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '50%', pointerEvents: 'none',
      }}/>
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 900,
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          color: 'var(--ff-green-deep)',
          margin: '0 0 1rem',
          letterSpacing: '-0.03em',
          lineHeight: 1.05,
        }}>
          ¿Listo para sentir la diferencia?
        </h2>
        <p style={{
          color: 'rgba(15,42,26,0.7)',
          fontSize: '1.1rem',
          marginBottom: '2.5rem',
          lineHeight: 1.6,
        }}>
          Envío gratis en tu primer pedido. Sin excusas para no empezar hoy.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#productos" className="btn-primary">
            Comprar ahora <IconArrow />
          </a>
          <a href="#" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.875rem 2rem',
            background: 'rgba(15,42,26,0.1)',
            color: 'var(--ff-green-deep)',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '0.8rem',
            letterSpacing: '0.05em',
            borderRadius: 999,
            border: '2px solid rgba(15,42,26,0.2)',
            textDecoration: 'none',
            transition: 'background 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(15,42,26,0.18)'}
          onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(15,42,26,0.1)'}>
            Ver más sabores
          </a>
        </div>
      </div>
    </section>
  )
}

// ── Footer ────────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer style={{ background: 'var(--ff-green-deep)', color: 'var(--ff-cream)', padding: '4rem 2rem 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem',
        }}>
          {/* Brand */}
          <div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 900,
              fontSize: '1.4rem',
              marginBottom: '1rem',
              letterSpacing: '-0.02em',
            }}>
              Fast<span style={{ color: 'var(--ff-lime)' }}>Fruitb</span>
            </div>
            <p style={{ color: 'rgba(253,246,227,0.55)', fontSize: '0.875rem', lineHeight: 1.7, maxWidth: 220 }}>
              Bebidas de fruta prensadas en frío para personas que viven al máximo.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
              {[IconInstagram, IconTikTok].map((Icon, i) => (
                <a key={i} href="#" style={{
                  width: 36, height: 36,
                  background: 'rgba(255,255,255,0.08)',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--ff-cream)',
                  textDecoration: 'none',
                  transition: 'background 0.2s, transform 0.2s',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLAnchorElement).style.background = 'var(--ff-lime)'
                  ;(e.currentTarget as HTMLAnchorElement).style.color = 'var(--ff-green-deep)'
                  ;(e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.08)'
                  ;(e.currentTarget as HTMLAnchorElement).style.color = 'var(--ff-cream)'
                  ;(e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)'
                }}>
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            {
              title: 'Empresa',
              links: ['Nosotros', 'La Ciencia', 'Blog', 'Trabaja con nosotros'],
            },
            {
              title: 'Productos',
              links: ['Tropical Burst', 'Citrus Rush', 'Berry Bliss', 'Pack Degustación'],
            },
            {
              title: 'Soporte',
              links: ['Contacto', 'Envíos', 'Devoluciones', 'Preguntas Frecuentes'],
            },
          ].map(col => (
            <div key={col.title}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--ff-lime)',
                marginBottom: '1.25rem',
              }}>
                {col.title}
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {col.links.map(link => (
                  <li key={link}>
                    <a href="#" style={{
                      color: 'rgba(253,246,227,0.6)',
                      textDecoration: 'none',
                      fontSize: '0.875rem',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--ff-cream)'}
                    onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(253,246,227,0.6)'}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div style={{
          background: 'rgba(255,255,255,0.05)',
          borderRadius: 16,
          padding: '2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1.5rem',
          marginBottom: '2.5rem',
        }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '0.25rem' }}>
              Únete al club fruitero
            </div>
            <div style={{ color: 'rgba(253,246,227,0.5)', fontSize: '0.875rem' }}>
              Recibe recetas, tips y descuentos exclusivos cada semana.
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <input
              type="email"
              placeholder="tu@email.com"
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: 999,
                padding: '0.7rem 1.25rem',
                color: 'var(--ff-cream)',
                fontSize: '0.875rem',
                outline: 'none',
                fontFamily: 'var(--font-body)',
                minWidth: 220,
              }}
            />
            <button className="btn-primary" style={{ padding: '0.7rem 1.5rem', fontSize: '0.75rem' }}>
              Suscribirme
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          paddingTop: '1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.75rem',
        }}>
          <div style={{ color: 'rgba(253,246,227,0.35)', fontSize: '0.8rem' }}>
            © 2026 Fast Fruitb. Todos los derechos reservados.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Privacidad', 'Términos', 'Cookies'].map(l => (
              <a key={l} href="#" style={{
                color: 'rgba(253,246,227,0.35)',
                textDecoration: 'none',
                fontSize: '0.8rem',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--ff-cream)'}
              onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(253,246,227,0.35)'}>
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────

function FastFruitbHome() {
  return (
    <div className="grain">
      <Nav />
      <Hero />
      <MarqueeStrip />
      <Benefits />
      <Products />
      <Certifications />
      <Testimonials />
      <CTABanner />
      <Footer />
    </div>
  )
}
