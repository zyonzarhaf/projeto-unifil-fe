import { MantineProvider } from "@mantine/core";
import { ModalsProvider } from "@mantine/modals";
import { Notifications } from "@mantine/notifications";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router";

import { SelecionarOrganizacao, SelecionarProjeto } from "@/features/ctx/ui/pages";
import {
  PageLoader,
  RequiresAuthentication,
  RequiresOrganizacao,
  RequiresPermissions,
  RequiresProjeto,
} from "@/ui/components";
import { theme, cssVarResolver } from "@/ui/config/theme";
import { AuthProvider, DIContainerProvider } from "@/ui/context";
import { MainLayout } from "@/ui/layouts";

// Auth
const Login = lazy(() => import("@/features/auth/ui/pages/Login"));
const EsqueciASenha = lazy(() => import("@/features/auth/ui/pages/EsqueciASenha"));
const RedefinicaoDeSenha = lazy(() => import("@/features/auth/ui/pages/RedefinicaoDeSenha"));

// Global
const Dashboard = lazy(() => import("@/ui/pages/Dashboard"));
const Perfil = lazy(() => import("@/ui/pages/Perfil"));
const NotFound = lazy(() => import("@/ui/pages/NotFound"));

// Features — Organizacao level
const Metodologias = lazy(() => import("@/features/metodologias/ui/pages/Metodologias"));
const CadastrarMetodologia = lazy(() => import("@/features/metodologias/ui/pages/CadastrarMetodologia"));
const EditarMetodologia = lazy(() => import("@/features/metodologias/ui/pages/EditarMetodologia"));
const MetodologiaDetalhe = lazy(() => import("@/features/metodologias/ui/pages/MetodologiaDetalhe"));
const MetodologiaCanvas = lazy(() => import("@/features/metodologias/ui/pages/MetodologiaCanvas"));
const Etapas = lazy(() => import("@/features/etapas/ui/pages/Etapas"));
const CadastrarEtapa = lazy(() => import("@/features/etapas/ui/pages/CadastrarEtapa"));
const EditarEtapa = lazy(() => import("@/features/etapas/ui/pages/EditarEtapa"));
const Usuarios = lazy(() => import("@/features/usuarios/ui/pages/Usuarios"));
const CadastrarUsuario = lazy(() => import("@/features/usuarios/ui/pages/CadastrarUsuario"));
const EditarUsuario = lazy(() => import("@/features/usuarios/ui/pages/EditarUsuario"));

// Features — Projeto level
const Tarefas = lazy(() => import("@/features/tarefas/ui/pages/Tarefas"));
const CadastrarTarefa = lazy(() => import("@/features/tarefas/ui/pages/CadastrarTarefa"));
const EditarTarefa = lazy(() => import("@/features/tarefas/ui/pages/EditarTarefa"));
const TarefaDetalhe = lazy(() => import("@/features/tarefas/ui/pages/TarefaDetalhe"));
const Status = lazy(() => import("@/features/status/ui/pages/Status"));
const CadastrarStatus = lazy(() => import("@/features/status/ui/pages/CadastrarStatus"));
const EditarStatus = lazy(() => import("@/features/status/ui/pages/EditarStatus"));
const Papeis = lazy(() => import("@/features/papeis/ui/pages/Papeis"));
const CadastrarPapel = lazy(() => import("@/features/papeis/ui/pages/CadastrarPapel"));
const EditarPapel = lazy(() => import("@/features/papeis/ui/pages/EditarPapel"));

import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "@mantine/dates/styles.css";
import "@/index.css";

const queryClient = new QueryClient();

const App = () => {
  return (
    <MantineProvider theme={theme} cssVariablesResolver={cssVarResolver} defaultColorScheme="light">
      <ModalsProvider>
        <Notifications position="top-right" />
        <BrowserRouter>
          <QueryClientProvider client={queryClient}>
            <DIContainerProvider>
              <AuthProvider>
                <Suspense fallback={<PageLoader />}>
                  <Routes>
                    <Route path="/" index element={<Login />} />
                    <Route path="/esqueci-a-senha" element={<EsqueciASenha />} />
                    <Route path="/redefinir-senha" element={<RedefinicaoDeSenha />} />

                    <Route element={<RequiresAuthentication />}>
                      <Route element={<MainLayout />}>
                        <Route path="/perfil" element={<Perfil />} />
                        <Route path="/organizacoes" element={<SelecionarOrganizacao />} />
                      </Route>

                      {/* Organizacao-scoped routes */}
                      <Route element={<RequiresOrganizacao />}>
                        <Route element={<MainLayout />}>
                          <Route path="/projetos" element={<SelecionarProjeto />} />

                          {/* Metodologias & Etapas — organizacao level */}
                          <Route element={<RequiresPermissions permissions="metodologias.access" />}>
                            <Route path="/metodologias" element={<Metodologias />} />
                            <Route path="/metodologias/nova" element={<CadastrarMetodologia />} />
                            <Route path="/metodologias/:id" element={<MetodologiaDetalhe />} />
                            <Route path="/metodologias/:id/editar" element={<EditarMetodologia />} />
                            <Route path="/metodologias/:id/canvas" element={<MetodologiaCanvas />} />
                          </Route>
                          <Route element={<RequiresPermissions permissions="etapas.access" />}>
                            <Route path="/etapas" element={<Etapas />} />
                            <Route path="/etapas/nova" element={<CadastrarEtapa />} />
                            <Route path="/etapas/:id/editar" element={<EditarEtapa />} />
                          </Route>
                          <Route element={<RequiresPermissions permissions={["usuarios.access", "usuarios.access-cross-organizacao"]} mode="or" />}>
                            <Route path="/usuarios" element={<Usuarios />} />
                            <Route path="/usuarios/novo" element={<CadastrarUsuario />} />
                            <Route path="/usuarios/:id/editar" element={<EditarUsuario />} />
                          </Route>
                        </Route>

                        {/* Projeto-scoped routes */}
                        <Route element={<RequiresProjeto />}>
                          <Route element={<MainLayout />}>
                            <Route element={<RequiresPermissions permissions="tarefas.access" />}>
                              <Route path="/dashboard" element={<Dashboard />} />
                              <Route path="/tarefas" element={<Tarefas />} />
                              <Route path="/tarefas/nova" element={<CadastrarTarefa />} />
                              <Route path="/tarefas/:id" element={<TarefaDetalhe />} />
                              <Route path="/tarefas/:id/editar" element={<EditarTarefa />} />
                            </Route>
                            <Route element={<RequiresPermissions permissions="status.access" />}>
                              <Route path="/status" element={<Status />} />
                              <Route path="/status/novo" element={<CadastrarStatus />} />
                              <Route path="/status/:id/editar" element={<EditarStatus />} />
                            </Route>
                            <Route element={<RequiresPermissions permissions="papeis.access" />}>
                              <Route path="/papeis" element={<Papeis />} />
                              <Route path="/papeis/novo" element={<CadastrarPapel />} />
                              <Route path="/papeis/:id/editar" element={<EditarPapel />} />
                            </Route>
                          </Route>
                        </Route>
                      </Route>
                    </Route>

                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Suspense>
              </AuthProvider>
            </DIContainerProvider>
          </QueryClientProvider>
        </BrowserRouter>
      </ModalsProvider>
    </MantineProvider>
  );
};

export default App;
