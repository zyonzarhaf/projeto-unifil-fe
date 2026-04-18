export const API_ROUTES = {
  // Auth
  CSRF_COOKIE: '/csrf-cookie',
  LOGIN: '/login',
  LOGOUT: '/logout',
  REGISTER: '/register',
  ME: '/me',
  REFRESH: '/refresh',

  // Context
  TENANT_CONTEXT: '/tenant-context',

  // Resources
  PROJETOS: '/projetos',
  ETAPAS: '/etapas',
  TAREFAS: '/tarefas',
  COMENTARIOS: '/comentarios',
  STATUS: '/status',
  METODOLOGIAS: '/metodologias',
  PAPEIS: '/papeis',
  TENANT_USUARIOS: '/tenant-usuarios',
} as const;
