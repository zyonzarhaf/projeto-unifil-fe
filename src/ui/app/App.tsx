import { MantineProvider } from "@mantine/core";
import { ModalsProvider } from "@mantine/modals";
import { Notifications } from "@mantine/notifications";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NuqsAdapter } from "nuqs/adapters/react-router/v7";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router";

import { AuthGuard, PageLoader, TenantGuard } from "@/ui/components";
import { theme, cssVarResolver } from "@/ui/config/theme";
import { AuthProvider, DIContainerProvider } from "@/ui/context";
import { MainLayout } from "@/ui/layouts";

const Login = lazy(() => import("@/features/usuarios/ui/pages/Login"));
const Register = lazy(() => import("@/features/usuarios/ui/pages/Register"));
const SelecionarTenant = lazy(() => import("@/features/tenants/ui/pages/SelecionarTenant"));
const Dashboard = lazy(() => import("@/ui/pages/Dashboard"));

const Projetos = lazy(() => import("@/features/projetos/ui/pages/Projetos"));
const CadastrarProjeto = lazy(() => import("@/features/projetos/ui/pages/CadastrarProjeto"));
const EditarProjeto = lazy(() => import("@/features/projetos/ui/pages/EditarProjeto"));
const ProjetoDetalhe = lazy(() => import("@/features/projetos/ui/pages/ProjetoDetalhe"));

const Tarefas = lazy(() => import("@/features/tarefas/ui/pages/Tarefas"));
const CadastrarTarefa = lazy(() => import("@/features/tarefas/ui/pages/CadastrarTarefa"));
const EditarTarefa = lazy(() => import("@/features/tarefas/ui/pages/EditarTarefa"));
const TarefaDetalhe = lazy(() => import("@/features/tarefas/ui/pages/TarefaDetalhe"));

const Metodologias = lazy(() => import("@/features/metodologias/ui/pages/Metodologias"));
const CadastrarMetodologia = lazy(() => import("@/features/metodologias/ui/pages/CadastrarMetodologia"));
const EditarMetodologia = lazy(() => import("@/features/metodologias/ui/pages/EditarMetodologia"));
const MetodologiaDetalhe = lazy(() => import("@/features/metodologias/ui/pages/MetodologiaDetalhe"));

const Status = lazy(() => import("@/features/status/ui/pages/Status"));
const CadastrarStatus = lazy(() => import("@/features/status/ui/pages/CadastrarStatus"));
const EditarStatus = lazy(() => import("@/features/status/ui/pages/EditarStatus"));

const Comentarios = lazy(() => import("@/features/comentarios/ui/pages/Comentarios"));
const Papeis = lazy(() => import("@/features/papeis/ui/pages/Papeis"));
const CadastrarPapel = lazy(() => import("@/features/papeis/ui/pages/CadastrarPapel"));
const EditarPapel = lazy(() => import("@/features/papeis/ui/pages/EditarPapel"));
const Etapas = lazy(() => import("@/features/etapas/ui/pages/Etapas"));
const CadastrarEtapa = lazy(() => import("@/features/etapas/ui/pages/CadastrarEtapa"));
const EditarEtapa = lazy(() => import("@/features/etapas/ui/pages/EditarEtapa"));
const Usuarios = lazy(() => import("@/features/usuarios/ui/pages/Usuarios"));
const CadastrarUsuario = lazy(() => import("@/features/usuarios/ui/pages/CadastrarUsuario"));
const EditarUsuario = lazy(() => import("@/features/usuarios/ui/pages/EditarUsuario"));
const UsuarioDetalhe = lazy(() => import("@/features/usuarios/ui/pages/UsuarioDetalhe"));
const Perfil = lazy(() => import("@/ui/pages/Perfil"));
const NotFound = lazy(() => import("@/ui/pages/NotFound"));

import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";

const queryClient = new QueryClient();

const App = () => (
  <MantineProvider defaultColorScheme="light" theme={theme} cssVariablesResolver={cssVarResolver}>
    <ModalsProvider>
      <Notifications position="top-right" />
      <NuqsAdapter>
      <BrowserRouter>
        <QueryClientProvider client={queryClient}>
          <DIContainerProvider>
            <AuthProvider>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route element={<AuthGuard />}>
                    <Route element={<MainLayout />}>
                      <Route path="/tenants" element={<SelecionarTenant />} />
                      <Route element={<TenantGuard />}>
                        <Route path="/dashboard" element={<Dashboard />} />

                        <Route path="/projetos" element={<Projetos />} />
                        <Route path="/projetos/novo" element={<CadastrarProjeto />} />
                        <Route path="/projetos/:id" element={<ProjetoDetalhe />} />
                        <Route path="/projetos/:id/editar" element={<EditarProjeto />} />

                        <Route path="/tarefas" element={<Tarefas />} />
                        <Route path="/tarefas/nova" element={<CadastrarTarefa />} />
                        <Route path="/tarefas/:id" element={<TarefaDetalhe />} />
                        <Route path="/tarefas/:id/editar" element={<EditarTarefa />} />

                        <Route path="/metodologias" element={<Metodologias />} />
                        <Route path="/metodologias/nova" element={<CadastrarMetodologia />} />
                        <Route path="/metodologias/:id" element={<MetodologiaDetalhe />} />
                        <Route path="/metodologias/:id/editar" element={<EditarMetodologia />} />

                        <Route path="/status" element={<Status />} />
                        <Route path="/status/novo" element={<CadastrarStatus />} />
                        <Route path="/status/:id/editar" element={<EditarStatus />} />

                        <Route path="/comentarios" element={<Comentarios />} />
                        <Route path="/papeis" element={<Papeis />} />
                        <Route path="/papeis/novo" element={<CadastrarPapel />} />
                        <Route path="/papeis/:id/editar" element={<EditarPapel />} />
                        <Route path="/etapas" element={<Etapas />} />
                        <Route path="/etapas/nova" element={<CadastrarEtapa />} />
                        <Route path="/etapas/:id/editar" element={<EditarEtapa />} />

                        <Route path="/usuarios" element={<Usuarios />} />
                        <Route path="/usuarios/novo" element={<CadastrarUsuario />} />
                        <Route path="/usuarios/:id" element={<UsuarioDetalhe />} />
                        <Route path="/usuarios/:id/editar" element={<EditarUsuario />} />

                        <Route path="/perfil" element={<Perfil />} />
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
      </NuqsAdapter>
    </ModalsProvider>
  </MantineProvider>
);

export default App;
