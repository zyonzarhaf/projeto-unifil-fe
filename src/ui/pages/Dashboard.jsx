import { Container, Title, Text, Button } from "@mantine/core";
import { useAuth } from "../context/AuthProvider";
import { useLogout } from "../hooks";

const Dashboard = () => {
  const { user } = useAuth();
  const { logout, logoutLoading } = useLogout();

  return (
    <Container>
      <Title order={1} mb="md">Dashboard</Title>
      <Text mb="md">Bem-vindo, {user?.name}!</Text>
      <Button onClick={logout} loading={logoutLoading}>
        Sair
      </Button>
    </Container>
  );
};

export default Dashboard;
