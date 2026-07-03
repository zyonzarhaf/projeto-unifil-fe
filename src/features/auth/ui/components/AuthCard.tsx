import { Card, Center } from "@mantine/core";
import type { ReactNode } from "react";

const AuthCard = ({ children }: { children: ReactNode }) => (
  <Center mih="100vh">
    <Card shadow="xl" w={380} maw="90vw" p="xl">
      {children}
    </Card>
  </Center>
);

export default AuthCard;
