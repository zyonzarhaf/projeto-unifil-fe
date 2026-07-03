import { Box, Card } from "@mantine/core";
import type { ReactNode } from "react";

const AuthCard = ({ children }: { children: ReactNode }) => (
  <Box
    style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <Card shadow="xl" w={380} maw="90vw" p="xl">
      {children}
    </Card>
  </Box>
);

export default AuthCard;
