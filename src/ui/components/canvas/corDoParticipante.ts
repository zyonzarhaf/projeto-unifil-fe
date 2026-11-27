// Cor fixa por usuário, a mesma no avatar e no cursor. O tema é em tons de
// cinza: as cores só distinguem quem é quem
const cores = [
  "#C92A2A",
  "#1971C2",
  "#2B8A3E",
  "#E67700",
  "#862E9C",
  "#0B7285",
  "#A61E4D",
  "#5F3DC4",
];

export const corDoParticipante = (usuarioId: number) =>
  cores[usuarioId % cores.length]!;
