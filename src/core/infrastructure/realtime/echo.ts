import Echo from "laravel-echo";
import Pusher from "pusher-js";

import { apiClient } from "../http/apiClient";
import { apiRoutes } from "../http/apiRoutes";

// undefined: ainda não criado; null: tempo real desligado (sem chave do Reverb)
let echo: Echo<"reverb"> | null | undefined;

const criarEcho = () => {
  const key = import.meta.env.VITE_REVERB_APP_KEY;

  if (!key) return null;

  const scheme = import.meta.env.VITE_REVERB_SCHEME ?? "https";
  const porta = Number(
    import.meta.env.VITE_REVERB_PORT ?? (scheme === "https" ? 443 : 80)
  );

  const instancia = new Echo<"reverb">({
    broadcaster: "reverb",
    key,
    wsHost: import.meta.env.VITE_REVERB_HOST ?? window.location.hostname,
    wsPort: porta,
    wssPort: porta,
    forceTLS: scheme === "https",
    enabledTransports: ["ws", "wss"],
    Pusher,
    // Os interceptors do Echo valem só para o axios global; o apiClient recebe
    // o X-Socket-ID abaixo
    withoutInterceptors: true,
    // Autoriza pelo apiClient, que já leva o cookie do JWT e o token CSRF
    channelAuthorization: {
      transport: "ajax",
      endpoint: apiRoutes.BROADCASTING_AUTH,
      customHandler: ({ socketId, channelName }, callback) => {
        apiClient
          .post(apiRoutes.BROADCASTING_AUTH, {
            socket_id: socketId,
            channel_name: channelName,
          })
          .then(({ data }) => callback(null, data))
          .catch(() =>
            callback(new Error("Canal do canvas não autorizado"), null)
          );
      },
    },
  });

  // O backend não devolve os eventos para a conexão que causou a mudança
  apiClient.interceptors.request.use((config) => {
    const socketId = instancia.socketId();

    if (socketId) config.headers["X-Socket-ID"] = socketId;

    return config;
  });

  return instancia;
};

// Uma conexão para o app inteiro, aberta no primeiro uso
export const obterEcho = () => {
  if (echo === undefined) echo = criarEcho();

  return echo;
};
