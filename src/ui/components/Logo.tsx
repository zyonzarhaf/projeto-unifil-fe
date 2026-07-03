import { Text } from "@mantine/core";
import { Link } from "react-router";

import usePermissions from "@/ui/hooks/usePermissions";

const Logo = () => {
  const { can } = usePermissions();
  const redirectTo = can("organizacoes.access")
    ? "/organizacoes"
    : "/dashboard";

  return (
    <Link to={redirectTo} style={{ textDecoration: "none" }}>
      <Text size="lg" fw={700}>
        ProjectManager
      </Text>
    </Link>
  );
};

export default Logo;
