import { MantineProvider } from "@mantine/core";
import { ModalsProvider } from "@mantine/modals";
import { Notifications } from "@mantine/notifications";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthGuard } from "./ui/components";
import { AuthProvider } from "./ui/context/AuthProvider";
import { MainLayout } from "./ui/layouts";
import Login from "./ui/pages/Login";
import Register from "./ui/pages/Register";
import Dashboard from "./ui/pages/Dashboard";
import NotFound from "./ui/pages/NotFound";
import Projetos from "./ui/pages/projetos/Projetos";
import CadastrarProjeto from "./ui/pages/projetos/CadastrarProjeto";
import Tarefas from "./ui/pages/Tarefas";
import Metodologias from "./ui/pages/metodologias/Metodologias";
import CadastrarMetodologia from "./ui/pages/metodologias/CadastrarMetodologia";
import Status from "./ui/pages/status/Status";
import CadastrarStatus from "./ui/pages/status/CadastrarStatus";
import Papeis from "./ui/pages/Papeis";
import Etapas from "./ui/pages/Etapas";
import Comentarios from "./ui/pages/Comentarios";

import "@mantine/core/styles.css";
import '@mantine/dates/styles.css';
import "@mantine/notifications/styles.css";

const queryClient = new QueryClient();

const App = () => {
  return (
    <MantineProvider defaultColorScheme="light">
      <ModalsProvider>
        <Notifications position="top-right" />
        <BrowserRouter>
          <QueryClientProvider client={queryClient}>
            <AuthProvider>
              <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route element={<AuthGuard />}>
                  <Route element={<MainLayout />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/projetos" element={<Projetos />} />
                    <Route path="/projetos/novo" element={<CadastrarProjeto />} />
                    <Route path="/tarefas" element={<Tarefas />} />
                    <Route path="/comentarios" element={<Comentarios />} />
                    <Route path="/metodologias" element={<Metodologias />} />
                    <Route path="/metodologias/nova" element={<CadastrarMetodologia />} />
                    <Route path="/status" element={<Status />} />
                    <Route path="/status/novo" element={<CadastrarStatus />} />
                    <Route path="/papeis" element={<Papeis />} />
                    <Route path="/etapas" element={<Etapas />} />
                  </Route>
                </Route>
                <Route path="*" element={<NotFound />} />
              </Routes>
            </AuthProvider>
          </QueryClientProvider>
        </BrowserRouter>
      </ModalsProvider>
    </MantineProvider>
  );
};

export default App;
