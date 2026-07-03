import { Anchor, Card, Center, Text, Title } from "@mantine/core";
import { Link, useSearchParams } from "react-router";

import AuthCard from "../components/AuthCard";
import RedefinicaoDeSenhaForm from "../components/RedefinicaoDeSenhaForm";

const RedefinicaoDeSenha = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const email = searchParams.get("email");

  if (!token || !email) {
    return (
      <Center mih="100vh">
        <Card shadow="xl" w={400} maw="90vw" ta="center" p="xl">
          <Title order={4} mb="sm">
            Link inválido
          </Title>
          <Text c="dimmed" mb="md">
            O link de redefinição de senha é inválido ou está incompleto.
          </Text>
          <Anchor component={Link} to="/" size="sm">
            Voltar ao login
          </Anchor>
        </Card>
      </Center>
    );
  }

  return (
    <AuthCard>
      <RedefinicaoDeSenhaForm token={token} email={email} />
    </AuthCard>
  );
};

export default RedefinicaoDeSenha;
