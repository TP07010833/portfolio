export const filters = ['Todos', 'Sistemas web', 'Automação'] as const

export type Capture = {
  file: string
  label: string
  width: number
  height: number
}

export type Project = {
  id: string
  name: string
  category: string
  filter: Exclude<(typeof filters)[number], 'Todos'>
  status?: string
  highlights: string[]
  description: string
  sections: { title: string; body: string | string[] }[]
  technologies?: string[]
  demo?: string
  captures: Capture[]
}

export const projects: Project[] = [
  {
    id: 'rasek',
    name: 'Rasek',
    category: 'Gerenciamento de credenciais e apoio à operação técnica',
    filter: 'Sistemas web',
    status: 'Em uso',
    highlights: ['Consulta centralizada', 'Acesso individual', 'Auditoria'],
    description: 'Sistema web que centraliza a consulta de senhas de alarmes para os técnicos da Inviolável durante os atendimentos em campo.',
    sections: [
      { title: 'Minha contribuição', body: 'Desenvolvi o Rasek e sou responsável pela manutenção e pela continuidade da operação do sistema usado pelos técnicos em campo.' },
      { title: 'Contexto e problema', body: 'Os técnicos consultavam um arquivo Excel para localizar as credenciais necessárias durante os atendimentos.' },
      { title: 'Solução desenvolvida', body: 'O Rasek centralizou essa consulta em uma aplicação web com autenticação por conta individual.' },
      { title: 'Funcionalidades', body: [
        'Autenticação individual e painel de senhas',
        'Consulta por código do cliente e geração de senhas para a operação técnica',
        'Monitoramento da equipe online',
        'Histórico de atividades e auditoria',
        'Indicadores de consultas no turno, último código consultado, última atividade e clientes com localização confirmada',
      ] },
      { title: 'Benefícios operacionais', body: 'A equipe consulta as informações necessárias em um único sistema durante o atendimento. O login individual e o histórico permitem acompanhar as consultas por usuário.' },
    ],
    captures: [
      { file: 'rasek-dashboard-anonimizado.png', label: 'Painel técnico com dados operacionais ocultados', width: 866, height: 539 },
      { file: 'rasek-login.png', label: 'Tela de autenticação do Rasek', width: 919, height: 446 },
    ],
  },
  {
    id: 'lavanderia',
    name: 'Sistema de Automação de Lavanderia',
    category: 'Automação de processos',
    filter: 'Automação',
    highlights: ['Cadastro via QR code', 'Validação facial', 'Auditoria de acessos'],
    description: 'Sistema de controle de acesso para a operação de uma lavanderia, com gestão de cadastros, sincronização com terminal facial e auditoria de eventos.',
    sections: [
      { title: 'Minha contribuição', body: 'Desenvolvi o sistema de automação da lavanderia e sou responsável pela manutenção e pela continuidade do serviço de controle de acesso.' },
      { title: 'Contexto', body: 'O projeto reúne em um painel administrativo as informações usadas para acompanhar o acesso de clientes à lavanderia.' },
      { title: 'Cadastro pelo QR code', body: 'Ao escanear o QR code na porta da lavanderia, o cliente abre a tela de identificação. Ele informa CPF, nome completo e celular e autoriza o uso da biometria facial para controle de acesso antes de avançar para a validação facial.' },
      { title: 'Funcionalidades', body: [
        'Autenticação para acessar o painel administrativo',
        'Consulta de cadastros com busca e filtros de status e terminal',
        'Acompanhamento da sincronização com o terminal facial',
        'Auditoria de eventos com resultados de acessos liberados e negados',
      ] },
    ],
    captures: [
      { file: 'lavanderia-painel-anonimizado.png', label: 'Painel de controle de acesso com dados ocultados', width: 935, height: 913 },
      { file: 'lavanderia-login.png', label: 'Tela de autenticação do sistema da lavanderia', width: 933, height: 870 },
      { file: 'lavanderia-cadastro.png', label: 'Tela de identificação do cliente aberta pelo QR code da porta', width: 741, height: 801 },
    ],
  },
]
