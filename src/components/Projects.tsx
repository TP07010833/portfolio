import { useEffect, useRef, useState } from 'react'
import { Maximize2, Workflow, X } from 'lucide-react'
import { filters, projects } from '../data/projects'
import type { Capture, Project } from '../data/projects'

function Screenshot({ capture }: { capture: Capture }) {
  return <img
    src={import.meta.env.BASE_URL + 'projects/' + capture.file}
    alt={capture.label}
    width={capture.width}
    height={capture.height}
    loading="lazy"
    decoding="async"
  />
}

function CaseDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const zoomButton = useRef<HTMLButtonElement>(null)
  const [captureIndex, setCaptureIndex] = useState<number | null>(null)
  const [originalSize, setOriginalSize] = useState(false)
  const thumbnailIndex = useRef<number | null>(null)
  const capture = captureIndex === null ? undefined : project.captures[captureIndex]

  useEffect(() => {
    dialog.current?.showModal()
  }, [])

  useEffect(() => {
    if (captureIndex !== null) zoomButton.current?.focus()
    else if (thumbnailIndex.current !== null) {
      dialog.current?.querySelectorAll<HTMLButtonElement>('.gallery-item')[thumbnailIndex.current]?.focus()
    }
  }, [captureIndex])

  return (
    <dialog
      ref={dialog}
      className="case-dialog"
      aria-labelledby="case-title"
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && capture) {
          event.preventDefault()
          setCaptureIndex(null)
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close()
      }}
    >
      <div className="case-body">
        <div className="case-header">
          <h2 id="case-title">{project.name}</h2>
          <button className="case-control" aria-label="Fechar estudo de caso" onClick={() => dialog.current?.close()} autoFocus><X size={20} /></button>
        </div>
        {capture ? (
          <div className="zoom-view">
            <div className="gallery-controls">
              <button ref={zoomButton} className="case-control" onClick={() => setCaptureIndex(null)}>Voltar aos detalhes</button>
              {project.captures.length > 1 && (
                <button className="case-control" onClick={() => {
                  setOriginalSize(false)
                  setCaptureIndex((index) => ((index ?? 0) + 1) % project.captures.length)
                }}>
                  Próxima captura
                </button>
              )}
            </div>
            <figure>
              <button className="case-control" aria-pressed={originalSize} onClick={() => setOriginalSize(!originalSize)}>
                <Maximize2 size={16} /> Tamanho original
              </button>
              <div className={originalSize ? 'zoom-image original-size' : 'zoom-image'} tabIndex={originalSize ? 0 : undefined}>
                <Screenshot capture={capture} />
              </div>
              <figcaption aria-live="polite">{capture.label}</figcaption>
            </figure>
          </div>
        ) : (
          <>
            <p>{project.description}</p>
            {project.sections.map(({ title, body }) => (
              <section key={title}>
                <h3>{title}</h3>
                {typeof body === 'string' ? <p>{body}</p> : <ul>{body.map(item => <li key={item}>{item}</li>)}</ul>}
              </section>
            ))}
            {project.technologies?.length ? <section><h3>Tecnologias utilizadas</h3><p>{project.technologies.join(' · ')}</p></section> : null}
            {project.captures.length > 0 && (
              <section>
                <h3>Capturas do sistema</h3>
                <div className="case-gallery">
                  {project.captures.map((image, index) => (
                    <button className="gallery-item" key={image.file} onClick={() => {
                      setOriginalSize(false)
                      thumbnailIndex.current = index
                      setCaptureIndex(index)
                    }}><Screenshot capture={image} /><span>{image.label}<Maximize2 size={16} /></span></button>
                  ))}
                </div>
              </section>
            )}
            {project.demo && <a className="case-control" href={project.demo}>Abrir demonstração</a>}
          </>
        )}
      </div>
    </dialog>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('Todos')
  const [selected, setSelected] = useState<Project | null>(null)

  const visibleProjects = projects.filter(project => filter === 'Todos' || project.filter === filter)

  return (
    <section className="projects-section section-wrap" id="projetos">
      <div className="section-heading">
        <h2>Projetos selecionados</h2>
        <p>Do controle de acesso à gestão de credenciais. Veja os sistemas, seus fluxos e minha contribuição em cada projeto.</p>
      </div>
      <div className="project-toolbar">
        <div className="filters" role="group" aria-label="Filtrar projetos">
          {filters.map(option => <button key={option} className="filter" aria-pressed={filter === option} onClick={() => setFilter(option)}>{option}</button>)}
        </div>
        <span className="project-count" role="status">{visibleProjects.length} {visibleProjects.length === 1 ? 'projeto' : 'projetos'}</span>
      </div>
      <div className="projects-grid">
        {visibleProjects.map(project => (
          <article className={project.status ? 'project-card featured' : 'project-card'} key={project.id}>
            {project.captures[0] ? (
              <div className="project-cover"><Screenshot capture={project.captures[0]} /></div>
            ) : (
              <div className="project-cover project-cover-icon" aria-hidden="true"><Workflow size={76} strokeWidth={1} /></div>
            )}
            <div className="project-info">
              <div className="project-category">{project.category}</div>
              <h3>{project.name}</h3>
              {project.status && <div className="project-status"><i />{project.status}</div>}
              <p>{project.description}</p>
              <ul className="project-highlights" aria-label="Destaques do projeto">
                {project.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
              </ul>
              <button className="case-control" aria-haspopup="dialog" aria-label={'Ver estudo de caso de ' + project.name} onClick={() => setSelected(project)}>Ver estudo de caso</button>
            </div>
          </article>
        ))}
      </div>
      {selected && <CaseDialog project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
