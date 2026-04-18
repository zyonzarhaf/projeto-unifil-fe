import type { Authenticator } from "./Authenticator";

type Dependencies = { authenticator: Authenticator };

export type AuthenticationService = {
  login: Authenticator["login"];
  logout: Authenticator["logout"];
  register: Authenticator["register"];
  me: Authenticator["me"];
};

const AuthenticationServiceFactory = ({
  authenticator,
}: Dependencies): AuthenticationService => ({ ...authenticator });

export default AuthenticationServiceFactory;
