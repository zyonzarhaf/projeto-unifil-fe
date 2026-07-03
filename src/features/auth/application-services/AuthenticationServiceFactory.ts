import type { Authenticator } from "./Authenticator";

type Dependencies = { authenticator: Authenticator };

export type AuthenticationService = {
  forgotPassword: Authenticator["forgotPassword"];
  login: Authenticator["login"];
  logout: Authenticator["logout"];
  me: Authenticator["me"];
  resetPassword: Authenticator["resetPassword"];
};

const AuthenticationServiceFactory = ({
  authenticator,
}: Dependencies): AuthenticationService => ({ ...authenticator });

export default AuthenticationServiceFactory;
