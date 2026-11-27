export const apiRoutes = {
  // Autenticação
  CSRF_COOKIE: "/csrf-cookie",
  FORGOT_PASSWORD: "/forgot-password",
  LOGIN: "/login",
  LOGOUT: "/logout",
  RESET_PASSWORD: "/reset-password",

  // Dashboard
  DASHBOARD: "/dashboard",

  // Canvas do projeto da sessão e autorização dos canais em tempo real
  CANVAS: "/canvas",
  BROADCASTING_AUTH: "/broadcasting/auth",

  // Sessão
  SESSAO_ORGANIZACAO: "/sessao/organizacao",
  SESSAO_PROJETO: "/sessao/projeto",

  // Recursos
  COMENTARIOS: "/comentarios",
  ETAPAS: "/etapas",
  METODOLOGIAS: "/metodologias",
  ORGANIZACOES: "/organizacoes",
  PAPEIS: "/papeis",
  PROJETOS: "/projetos",
  STATUS: "/status",
  TAREFAS: "/tarefas",
  USUARIOS: "/usuarios",
} as const;
