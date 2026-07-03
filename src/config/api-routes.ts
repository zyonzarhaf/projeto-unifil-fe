export const API_ROUTES = {
  // Auth
  CSRF_COOKIE: '/csrf-cookie',
  FORGOT_PASSWORD: '/forgot-password',
  LOGIN: '/login',
  LOGOUT: '/logout',
  RESET_PASSWORD: '/reset-password',
  ME: '/me',
  PERFIL: '/perfil',

  // Context
  ORGANIZACAO_CONTEXT: '/organizacao-context',
  PROJETO_CONTEXT: '/projeto-context',

  // Resources
  COMENTARIOS: '/comentarios',
  ETAPAS: '/etapas',
  METODOLOGIAS: '/metodologias',
  PAPEIS: '/papeis',
  PROJETOS: '/projetos',
  STATUS: '/status',
  TAREFAS: '/tarefas',
  TENANT_USUARIOS: '/tenant-usuarios',
} as const;
