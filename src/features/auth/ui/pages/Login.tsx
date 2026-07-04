import { MantineProvider } from "@mantine/core";

import AuthCard from "../components/AuthCard";
import LoginForm from "../components/LoginForm";

/**
 * PALIATIVO: Força tema claro na página de login
 * independente da preferência do usuário.
 * No tema escuro a página de login apresenta problemas
 * visuais (botões ilegíveis, contraste ruim).
 * TODO: Remover quando o tema escuro for devidamente
 * implementado.
 */
const Login = () => (
  <MantineProvider forceColorScheme="light">
    <AuthCard>
      <LoginForm />
    </AuthCard>
  </MantineProvider>
);

export default Login;
