import { useEffect, useRef, useState } from 'react'
import {
  Braces, Code2, Database, Mail, Menu, MessageCircle, X, Layers3
} from 'lucide-react'
import AboutTyping from './components/AboutTyping'
import CodingAnimation from './components/CodingAnimation'
import Projects from './components/Projects'
import TechnologyAnimation from './components/TechnologyAnimation'
import { stackGroups } from './data/stack'
import { profile } from './data/profile'

const navigation = [
  { id: 'projetos', label: 'Projetos' },
  { id: 'stack', label: 'Tecnologias' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'contato', label: 'Contato' },
]

const contacts = [
  { name: 'Conversar no WhatsApp', href: profile.contacts.whatsapp, Icon: MessageCircle },
  { name: 'E-mail', href: profile.contacts.email && 'mailto:' + profile.contacts.email, Icon: Mail },
  { name: 'GitHub', href: profile.contacts.github, Icon: Code2 },
  { name: 'LinkedIn', href: profile.contacts.linkedin, Icon: Braces },
].filter(contact => contact.href)

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('inicio')
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const sections = [...navigation].reverse().map(({ id }) => document.getElementById(id))
    let frame = 0

    const update = () => {
      frame = 0
      const threshold = Math.min(180, window.innerHeight * 0.3)
      const current = sections.find(section => section && section.getBoundingClientRect().top <= threshold)
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      setActiveSection(atEnd ? 'contato' : current?.id ?? 'inicio')
    }

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <header className="site-header" onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          closeMenu()
          menuButton.current?.focus()
        }
      }}>
        <a className="brand" href="#inicio" onClick={closeMenu}><img className="brand-portrait" src={import.meta.env.BASE_URL + profile.photo.file} alt={profile.photo.alt} width={profile.photo.width} height={profile.photo.height} /><span>{profile.name}<small>Desenvolvedor de software</small></span></a>
        <button ref={menuButton} className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="menu-principal" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}>{menuOpen ? <X /> : <Menu />}</button>
        <nav id="menu-principal" aria-label="Navegação principal" className={menuOpen ? 'nav nav-open' : 'nav'}>
          {navigation.map(({ id, label }) => (
            <a
              key={id}
              href={'#' + id}
              className={id === 'contato' ? 'nav-contact' : undefined}
              aria-current={activeSection === id ? 'location' : undefined}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main id="conteudo" tabIndex={-1}>
        <section className="hero section-wrap" id="inicio">
          <div className="hero-copy">
            <p className="hero-kicker">PORTFÓLIO · DESENVOLVIMENTO DE SOFTWARE</p>
            <p className="hero-name">{profile.name}</p>
            <h1>Desenvolvimento e manutenção de <span>sistemas web.</span></h1>
            <p className="hero-description">Desenvolvo sistemas para automatizar processos e integrar ferramentas. Também sou responsável pela manutenção e pela continuidade da operação dos sistemas que apresento aqui.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projetos">Ver estudos de caso</a>
              <a className="text-link" href="#contato">Entrar em contato</a>
            </div>
            <ul className="hero-signals" aria-label="Especialidades">
              <li>Sistemas web</li>
              <li>Automação</li>
              <li>Integrações</li>
            </ul>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="code-card">
              <div className="code-card-top"><span className="code-lights"><i/><i/><i/></span><span>solution.py</span><span className="code-lang">PY</span></div>
              <CodingAnimation />
            </div>
          </div>
        </section>

        <Projects />

        <section className="stack-section section-wrap" id="stack">
          <div className="section-heading">
            <div><span className="section-label">FERRAMENTAS</span><h2>Tecnologias</h2></div>
            <p>Uma base técnica orientada a aplicações web, integrações e manutenção de sistemas em produção.</p>
          </div>
          <div className="stack-grid">
            {stackGroups.map((group, index) => (
              <article className="stack-card" key={group.title} tabIndex={0}>
                <div className="stack-card-top"><span className="stack-icon">{index === 0 ? <Code2/> : index === 1 ? <Braces/> : index === 2 ? <Database/> : <Layers3/>}</span></div>
                <h3>{group.title}</h3>
                <TechnologyAnimation items={group.items} />
              </article>
            ))}
          </div>
        </section>

        <section className="about-section section-wrap" id="sobre">
          <div className="section-heading">
            <div><span className="section-label">TRAJETÓRIA</span><h2>Sobre mim</h2></div>
            <p>Foco em compreender a rotina operacional antes de transformar necessidades em software.</p>
          </div>
          <div className="about-grid">
            <div className="about-copy"><AboutTyping text={profile.about} /></div>
            <dl className="about-facts">
              <div><dt>Formação</dt><dd>{profile.education}</dd></div>
              <div><dt>Áreas de interesse</dt><dd>{profile.interests}</dd></div>
            </dl>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contato">
          <div className="contact-box">
            <div className="contact-copy">
              <div className="eyebrow">CONTATO</div>
              <h2>Vamos <span>conversar?</span></h2>
              <p>Projetos, oportunidades e soluções digitais.</p>
              {contacts.length > 0 ? (
                <div className="contact-links">
                  {contacts.map(({ name, href, Icon }) => (
                    <a key={name} href={href} target="_blank" rel="noreferrer"><Icon size={18} /> <span>{name}</span></a>
                  ))}
                </div>
              ) : <div className="contact-pending"><span>Disponível para oportunidades</span><p>Os canais profissionais serão publicados em breve.</p></div>}
            </div>
            <div className="contact-motion" aria-hidden="true">
              <svg viewBox="0 0 360 120" preserveAspectRatio="none">
                <g className="circuit-traces">
                  <path id="trace-one" d="M0 16H68L92 40H156L180 64H244L270 38H360" />
                  <path id="trace-two" d="M0 39H48L72 63H126L151 88H210L238 60H302L326 84H360" />
                  <path id="trace-three" d="M0 76H39L64 51H112L137 26H195L221 51H285L310 26H360" />
                  <path id="trace-four" d="M0 102H84L108 78H164L188 102H251L278 75H360" />
                  <path d="M20 0V25L45 50V120" /><path d="M118 0V17L143 42V120" />
                  <path d="M234 0V22L259 47V120" /><path d="M326 0V35L302 59V120" />
                </g>
                <g className="circuit-nodes">
                  <circle cx="68" cy="16" r="2.3" /><circle cx="156" cy="40" r="2.3" /><circle cx="244" cy="64" r="2.3" />
                  <circle cx="72" cy="63" r="2.3" /><circle cx="210" cy="88" r="2.3" /><circle cx="302" cy="60" r="2.3" />
                  <circle cx="64" cy="51" r="2.3" /><circle cx="195" cy="26" r="2.3" /><circle cx="285" cy="51" r="2.3" />
                </g>
                <g className="circuit-packets">
                  <circle r="3.6"><animateMotion dur="3.2s" repeatCount="indefinite"><mpath href="#trace-one" /></animateMotion></circle>
                  <circle r="3.2"><animateMotion dur="4.1s" begin="-1.3s" repeatCount="indefinite"><mpath href="#trace-two" /></animateMotion></circle>
                  <circle r="3.8"><animateMotion dur="3.7s" begin="-2.2s" repeatCount="indefinite"><mpath href="#trace-three" /></animateMotion></circle>
                  <circle r="3.1"><animateMotion dur="4.6s" begin="-2.8s" repeatCount="indefinite"><mpath href="#trace-four" /></animateMotion></circle>
                </g>
                <path className="circuit-signal" d="M0 16H68L92 40H156L180 64H244L270 38H360" />
                <path className="circuit-signal circuit-signal-delayed" d="M0 76H39L64 51H112L137 26H195L221 51H285L310 26H360" />
                <path className="circuit-signal circuit-signal-slow" d="M0 102H84L108 78H164L188 102H251L278 75H360" />
              </svg>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <p className="footer-specialties">Sistemas web · Automação · Integração de sistemas</p>
        <span>© {new Date().getFullYear()} · Portfólio</span>
        <a href="#inicio">VOLTAR AO TOPO</a>
      </footer>
    </div>
  )
}

export default App
