import { MantineProvider } from "@mantine/core";
import { ModalsProvider } from "@mantine/modals";
import { Notifications } from "@mantine/notifications";
import { QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router";

import type { AppDependenciesContainer } from "@/config/appDependenciesContainer";
import { queryClient } from "@/config/reactQuery";
import { theme, cssVarResolver } from "@/config/theme";
import { PageLoader } from "@/ui/components/PageLoader";
import { AppDependenciesProvider } from "@/ui/context/AppDependenciesProvider";
import { AuthProvider } from "@/ui/context/AuthProvider";
import { ExigeAutenticacao } from "@/ui/guards/ExigeAutenticacao";
import { ExigeOrganizacao } from "@/ui/guards/ExigeOrganizacao";
import { ExigePermissoes } from "@/ui/guards/ExigePermissoes";
import { ExigeProjeto } from "@/ui/guards/ExigeProjeto";
import { RecusaBackoffice } from "@/ui/guards/RecusaBackoffice";
import { MainLayout } from "@/ui/layouts/MainLayout";
import { Organizacao, Projeto } from "@/ui/pages/Sessao";

// Auth
const Entrar = lazy(() =>
  import("@/ui/pages/Entrar").then((m) => ({ default: m.Entrar }))
);
const EsqueciASenha = lazy(() =>
  import("@/ui/pages/EsqueciASenha").then((m) => ({ default: m.EsqueciASenha }))
);
const RedefinicaoDeSenha = lazy(() =>
  import("@/ui/pages/RedefinicaoDeSenha").then((m) => ({
    default: m.RedefinicaoDeSenha,
  }))
);

// Global
const Dashboard = lazy(() =>
  import("@/ui/pages/Dashboard").then((m) => ({ default: m.Dashboard }))
);
const Perfil = lazy(() =>
  import("@/ui/pages/Perfil").then((m) => ({ default: m.Perfil }))
);
const NotFound = lazy(() =>
  import("@/ui/pages/NotFound").then((m) => ({ default: m.NotFound }))
);

// Features — Global
const Organizacoes = lazy(() =>
  import("@/ui/pages/Organizacoes").then((m) => ({ default: m.Organizacoes }))
);
const CadastrarOrganizacao = lazy(() =>
  import("@/ui/pages/CadastrarOrganizacao").then((m) => ({
    default: m.CadastrarOrganizacao,
  }))
);

// Features — Organizacao level
const Metodologias = lazy(() =>
  import("@/ui/pages/Metodologias").then((m) => ({ default: m.Metodologias }))
);
const CadastrarMetodologia = lazy(() =>
  import("@/ui/pages/CadastrarMetodologia").then((m) => ({
    default: m.CadastrarMetodologia,
  }))
);
const MetodologiaDetalhe = lazy(() =>
  import("@/ui/pages/MetodologiaDetalhe").then((m) => ({
    default: m.MetodologiaDetalhe,
  }))
);
const MetodologiaCanvas = lazy(() =>
  import("@/ui/pages/MetodologiaCanvas").then((m) => ({
    default: m.MetodologiaCanvas,
  }))
);
const Etapas = lazy(() =>
  import("@/ui/pages/Etapas").then((m) => ({ default: m.Etapas }))
);
const CadastrarEtapa = lazy(() =>
  import("@/ui/pages/CadastrarEtapa").then((m) => ({
    default: m.CadastrarEtapa,
  }))
);
const Usuarios = lazy(() =>
  import("@/ui/pages/Usuarios").then((m) => ({ default: m.Usuarios }))
);
const CadastrarUsuario = lazy(() =>
  import("@/ui/pages/CadastrarUsuario").then((m) => ({
    default: m.CadastrarUsuario,
  }))
);
const Projetos = lazy(() =>
  import("@/ui/pages/Projetos").then((m) => ({ default: m.Projetos }))
);
const CadastrarProjeto = lazy(() =>
  import("@/ui/pages/CadastrarProjeto").then((m) => ({
    default: m.CadastrarProjeto,
  }))
);
const ProjetoDetalhe = lazy(() =>
  import("@/ui/pages/ProjetoDetalhe").then((m) => ({
    default: m.ProjetoDetalhe,
  }))
);

// Features — Projeto level
const Tarefas = lazy(() =>
  import("@/ui/pages/Tarefas").then((m) => ({ default: m.Tarefas }))
);
const CadastrarTarefa = lazy(() =>
  import("@/ui/pages/CadastrarTarefa").then((m) => ({
    default: m.CadastrarTarefa,
  }))
);
const TarefaDetalhe = lazy(() =>
  import("@/ui/pages/TarefaDetalhe").then((m) => ({ default: m.TarefaDetalhe }))
);
const Status = lazy(() =>
  import("@/ui/pages/Status").then((m) => ({ default: m.Status }))
);
const CadastrarStatus = lazy(() =>
  import("@/ui/pages/CadastrarStatus").then((m) => ({
    default: m.CadastrarStatus,
  }))
);
const Papeis = lazy(() =>
  import("@/ui/pages/Papeis").then((m) => ({ default: m.Papeis }))
);
const CadastrarPapel = lazy(() =>
  import("@/ui/pages/CadastrarPapel").then((m) => ({
    default: m.CadastrarPapel,
  }))
);

import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "@mantine/dates/styles.css";
import "@/index.css";

type Props = {
  appDependenciesContainer: AppDependenciesContainer;
};

export const App = ({ appDependenciesContainer }: Props) => {
  return (
    <MantineProvider
      theme={theme}
      cssVariablesResolver={cssVarResolver}
      defaultColorScheme="light"
    >
      <ModalsProvider>
        <Notifications position="top-right" />
        <BrowserRouter>
          <QueryClientProvider client={queryClient}>
            <AppDependenciesProvider
              appDependenciesContainer={appDependenciesContainer}
            >
              <AuthProvider>
                <Suspense fallback={<PageLoader />}>
                  <Routes>
                    <Route path="/" index element={<Entrar />} />
                    <Route
                      path="/esqueci-a-senha"
                      element={<EsqueciASenha />}
                    />
                    <Route
                      path="/redefinir-senha"
                      element={<RedefinicaoDeSenha />}
                    />

                    <Route element={<ExigeAutenticacao />}>
                      <Route element={<MainLayout />}>
                        <Route path="/perfil" element={<Perfil />} />

                        <Route
                          element={
                            <ExigePermissoes permissions="organizacoes.acessar" />
                          }
                        >
                          <Route
                            path="/organizacoes"
                            element={<Organizacoes />}
                          />
                          <Route
                            path="/organizacoes/nova"
                            element={<CadastrarOrganizacao />}
                          />
                          <Route
                            path="/organizacoes/:id/editar"
                            element={<CadastrarOrganizacao />}
                          />
                        </Route>

                        {/* Super-administrador em todas as organizações; administrador na da sessão */}
                        <Route
                          element={
                            <ExigePermissoes
                              permissions={[
                                "usuarios.acessar",
                                "usuarios.acessar-entre-organizacoes",
                              ]}
                              mode="or"
                            />
                          }
                        >
                          <Route path="/usuarios" element={<Usuarios />} />
                          <Route
                            path="/usuarios/novo"
                            element={<CadastrarUsuario />}
                          />
                          <Route
                            path="/usuarios/:id/editar"
                            element={<CadastrarUsuario />}
                          />
                        </Route>

                        {/* Organizacao-scoped routes; backoffice não seleciona organização */}
                        <Route element={<RecusaBackoffice />}>
                          <Route
                            path="/sessao/organizacao"
                            element={<Organizacao />}
                          />
                          <Route element={<ExigeOrganizacao />}>
                            <Route
                              path="/sessao/projeto"
                              element={<Projeto />}
                            />

                            {/* Metodologias & Etapas — organizacao level */}
                            <Route
                              element={
                                <ExigePermissoes permissions="metodologias.acessar" />
                              }
                            >
                              <Route
                                path="/metodologias"
                                element={<Metodologias />}
                              />
                              <Route
                                path="/metodologias/nova"
                                element={<CadastrarMetodologia />}
                              />
                              <Route
                                path="/metodologias/:id"
                                element={<MetodologiaDetalhe />}
                              />
                              <Route
                                path="/metodologias/:id/editar"
                                element={<CadastrarMetodologia />}
                              />
                              <Route
                                path="/metodologias/:id/canvas"
                                element={<MetodologiaCanvas />}
                              />
                            </Route>
                            <Route
                              element={
                                <ExigePermissoes permissions="etapas.acessar" />
                              }
                            >
                              <Route path="/etapas" element={<Etapas />} />
                              <Route
                                path="/etapas/nova"
                                element={<CadastrarEtapa />}
                              />
                              <Route
                                path="/etapas/:id/editar"
                                element={<CadastrarEtapa />}
                              />
                            </Route>
                            <Route
                              element={
                                <ExigePermissoes permissions="projetos.acessar" />
                              }
                            >
                              <Route path="/projetos" element={<Projetos />} />
                              <Route
                                path="/projetos/novo"
                                element={<CadastrarProjeto />}
                              />
                              <Route
                                path="/projetos/:id"
                                element={<ProjetoDetalhe />}
                              />
                              <Route
                                path="/projetos/:id/editar"
                                element={<CadastrarProjeto />}
                              />
                            </Route>

                            {/* Projeto-scoped routes */}
                            <Route element={<ExigeProjeto />}>
                              <Route
                                element={
                                  <ExigePermissoes permissions="tarefas.acessar" />
                                }
                              >
                                <Route
                                  path="/dashboard"
                                  element={<Dashboard />}
                                />
                                <Route path="/tarefas" element={<Tarefas />} />
                                <Route
                                  path="/tarefas/nova"
                                  element={<CadastrarTarefa />}
                                />
                                <Route
                                  path="/tarefas/:id"
                                  element={<TarefaDetalhe />}
                                />
                                <Route
                                  path="/tarefas/:id/editar"
                                  element={<CadastrarTarefa />}
                                />
                              </Route>
                              <Route
                                element={
                                  <ExigePermissoes permissions="status.acessar" />
                                }
                              >
                                <Route path="/status" element={<Status />} />
                                <Route
                                  path="/status/novo"
                                  element={<CadastrarStatus />}
                                />
                                <Route
                                  path="/status/:id/editar"
                                  element={<CadastrarStatus />}
                                />
                              </Route>
                              <Route
                                element={
                                  <ExigePermissoes permissions="papeis.acessar" />
                                }
                              >
                                <Route path="/papeis" element={<Papeis />} />
                                <Route
                                  path="/papeis/novo"
                                  element={<CadastrarPapel />}
                                />
                                <Route
                                  path="/papeis/:id/editar"
                                  element={<CadastrarPapel />}
                                />
                              </Route>
                            </Route>
                          </Route>
                        </Route>
                      </Route>
                    </Route>

                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Suspense>
              </AuthProvider>
            </AppDependenciesProvider>
          </QueryClientProvider>
        </BrowserRouter>
      </ModalsProvider>
    </MantineProvider>
  );
};
