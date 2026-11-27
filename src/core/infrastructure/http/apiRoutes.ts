export const apiRoutes = {
  // Auth
  CSRF_COOKIE: "/csrf-cookie",
  FORGOT_PASSWORD: "/forgot-password",
  LOGIN: "/login",
  LOGOUT: "/logout",
  RESET_PASSWORD: "/reset-password",

  // Dashboard
  DASHBOARD: "/dashboard",

  // Sessão
  SESSAO_ORGANIZACAO: "/sessao/organizacao",
  SESSAO_PROJETO: "/sessao/projeto",

  // Resources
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
