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
  { name: 'WhatsApp · (96) 98120-9329', href: profile.contacts.whatsapp, Icon: MessageCircle },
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
        <a className="brand" href="#inicio" onClick={closeMenu}><img className="brand-portrait" src={import.meta.env.BASE_URL + profile.photo.file} alt={profile.photo.alt} width={profile.photo.width} height={profile.photo.height} /><span>Desenvolvedor de software</span></a>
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
              <h2>Vamos conversar sobre<br/><span>seu próximo sistema.</span></h2>
              <p>Estou aberto a oportunidades profissionais e projetos que transformem processos operacionais em soluções digitais claras e confiáveis.</p>
              {contacts.length > 0 ? (
                <div className="contact-links">
                  {contacts.map(({ name, href, Icon }) => (
                    <a key={name} href={href} target="_blank" rel="noreferrer"><Icon size={18} /> <span>{name}</span></a>
                  ))}
                </div>
              ) : <div className="contact-pending"><span>Disponível para oportunidades</span><p>Os canais profissionais serão publicados em breve.</p></div>}
            </div>
            <aside className="contact-aside" aria-label="Áreas de atuação">
              <p className="contact-availability"><i />Disponível para oportunidades</p>
              <div className="contact-focus">
                <span>ÁREAS DE ATUAÇÃO</span>
                <ul>
                  <li>Sistemas web</li>
                  <li>Automação de processos</li>
                  <li>Integração de sistemas</li>
                </ul>
              </div>
            </aside>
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
