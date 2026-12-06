import type { CSSProperties } from 'react'
import { Braces, Code2, Terminal } from 'lucide-react'
import type { Technology } from '../data/stack'

const logos: Record<string, string> = {
  Python: 'python-original.svg',
  FastAPI: 'fastapi-original.svg',
  JavaScript: 'javascript-original.svg',
  TypeScript: 'typescript-original.svg',
  React: 'react-original.svg',
  'SQL Server': 'microsoftsqlserver-plain.svg',
  PostgreSQL: 'postgresql-original.svg',
  Git: 'git-original.svg',
  GitHub: 'github-original.svg',
  'VS Code': 'vscode-original.svg',
}

const fallbackIcons = { 'APIs REST': Braces, Codex: Terminal }

export default function TechnologyAnimation({ items }: { items: Technology[] }) {
  return (
    <ul className="technology-symbols">
      {items.map(({ name, status }, index) => {
        const logo = logos[name]
        const Symbol = fallbackIcons[name as keyof typeof fallbackIcons] ?? Code2

        return (
          <li key={name} style={{ '--symbol-delay': `${index * 70}ms` } as CSSProperties}>
            <span className="technology-symbol" aria-hidden="true">
              {logo ? (
                <img
                  className={name === 'GitHub' ? 'technology-logo technology-logo-light' : 'technology-logo'}
                  src={import.meta.env.BASE_URL + 'technologies/' + logo}
                  width={24}
                  height={24}
                  alt=""
                />
              ) : name === 'SQL' ? 'SQL' : <Symbol size={21} strokeWidth={1.7} />}
            </span>
            <span>{name}</span>
            {status && <small>{status === 'prática' ? 'Em prática' : 'Em aprendizado'}</small>}
          </li>
        )
      })}
    </ul>
  )
}
