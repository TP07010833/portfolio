export type Technology = {
  name: string
  status?: 'prática' | 'aprendizado'
}

export const stackGroups: { title: string; items: Technology[] }[] = [
  { title: 'Backend', items: [{ name: 'Python' }, { name: 'FastAPI' }, { name: 'APIs REST' }] },
  { title: 'Frontend', items: [{ name: 'JavaScript' }, { name: 'TypeScript' }, { name: 'React' }] },
  { title: 'Banco de dados', items: [{ name: 'SQL Server' }, { name: 'PostgreSQL' }, { name: 'SQL' }] },
  { title: 'Ferramentas', items: [{ name: 'Git' }, { name: 'GitHub' }, { name: 'VS Code' }, { name: 'Codex', status: 'prática' }] },
]
