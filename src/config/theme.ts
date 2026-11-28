import {
  Anchor,
  AppShell,
  Badge,
  Button,
  Card,
  createTheme,
  type CSSVariablesResolver,
  Divider,
  InputBase,
  Menu,
  Modal,
  NavLink,
  NumberInput,
  Pagination,
  Paper,
  PasswordInput,
  Select,
  Table,
  TextInput,
  Textarea,
  Title,
} from "@mantine/core";

/**
 * DESIGN SYSTEM BRUTALISTA
 *
 * Princípios:
 * - Estética crua, sem polimento: border-radius zero, arestas duras
 * - Alto contraste: preto no branco, branco no preto
 * - Tipografia monoespaçada: aspecto mecânico, utilitário
 * - Sombras deslocadas: sólidas, sem desfoque — como papel recortado
 * - Bordas grossas: 2px sólidas, linhas estruturais inconfundíveis
 * - Caixa alta: rotulagem industrial
 * - Espaçamento apertado: layout denso e funcional
 *
 * Filosofia da paleta:
 * Uma escala de cinza de 10 passos com saltos intencionais para contraste.
 * Os passos 0-2 são superfícies claras, 3-4 são tons médios,
 * 5-6 são cinzas estruturais, 7-9 são âncoras escuras.
 */

export const theme = createTheme({
  /**
   * ─── PALETA DE CORES ─────────────────────────────────
   * Escala de cinza com progressão clara do branco-papel
   * ao preto-tinta. Cada tom tem um papel definido.
   */
  colors: {
    gray: [
      "#FFFFFF", // 0 - branco puro / fundo claro
      "#F5F5F5", // 1 - branco suave / superfície clara
      "#E8E8E8", // 2 - borda clara / divisor claro
      "#C4C4C4", // 3 - médio-claro / texto desabilitado
      "#9E9E9E", // 4 - cinza médio / placeholder
      "#6B6B6B", // 5 - médio-escuro / texto secundário
      "#424242", // 6 - cinza escuro / texto forte no modo escuro
      "#2B2B2B", // 7 - quase preto / superfície escura
      "#1A1A1A", // 8 - preto profundo / fundo escuro
      "#000000", // 9 - preto puro / tinta
    ],
  },

  /**
   * ─── COR PRIMÁRIA ────────────────────────────────────
   * Cinza como primária, com tons escuros nos dois modos.
   * Claro: gray[9] (preto), Escuro: gray[8] (preto profundo).
   * O autoContrast ajusta a cor do texto automaticamente.
   */
  primaryColor: "gray",
  primaryShade: { light: 9, dark: 8 },
  autoContrast: true,
  luminanceThreshold: 0.64,
  black: "#000000",
  white: "#FFFFFF",

  /**
   * ─── TIPOGRAFIA ──────────────────────────────────────
   * Monoespaçada: crua, mecânica, utilitária.
   * Tamanhos de fonte enxutos — o brutalismo não sussurra.
   */
  fontFamily: "'Courier New', Courier, monospace",
  headings: {
    fontFamily: "'Courier New', Courier, monospace",
    fontWeight: "900",
    sizes: {
      h1: { fontSize: "2.25rem", lineHeight: "1.1" },
      h2: { fontSize: "1.75rem", lineHeight: "1.15" },
      h3: { fontSize: "1.375rem", lineHeight: "1.2" },
      h4: { fontSize: "1.125rem", lineHeight: "1.25" },
      h5: { fontSize: "1rem", lineHeight: "1.3" },
      h6: { fontSize: "0.875rem", lineHeight: "1.4" },
    },
  },
  fontSizes: {
    xs: "0.6875rem",
    sm: "0.8125rem",
    md: "0.9375rem",
    lg: "1.0625rem",
    xl: "1.25rem",
  },
  lineHeights: {
    xs: "1.4",
    sm: "1.45",
    md: "1.5",
    lg: "1.55",
    xl: "1.6",
  },

  /**
   * ─── ESPAÇAMENTO ─────────────────────────────────────
   * Apertado e funcional. O brutalismo é denso.
   */
  spacing: {
    xs: "0.375rem",
    sm: "0.625rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2.25rem",
  },

  /**
   * ─── RAIO DA BORDA ───────────────────────────────────
   * Zero. Em todo lugar. Nada de suavidade.
   */
  radius: {
    xs: "0",
    sm: "0",
    md: "0",
    lg: "0",
    xl: "0",
  },
  defaultRadius: "0",

  /**
   * ─── SOMBRAS ─────────────────────────────────────────
   * Sombras sólidas deslocadas — sem desfoque, sem espalhamento.
   * Como uma folha de papel erguida da mesa.
   */
  shadows: {
    xs: "2px 2px 0 0 var(--app-border)",
    sm: "3px 3px 0 0 var(--app-border)",
    md: "4px 4px 0 0 var(--app-border)",
    lg: "6px 6px 0 0 var(--app-border)",
    xl: "8px 8px 0 0 var(--app-border)",
  },

  /**
   * ─── CURSOR ──────────────────────────────────────────
   */
  cursorType: "pointer",

  /**
   * ─── SOBRESCRITAS DE COMPONENTES ─────────────────────
   * Todo componente recebe o tratamento brutalista.
   * As bordas são estruturais. A tipografia é imponente.
   */
  components: {
    Button: Button.extend({
      defaultProps: {
        radius: 0,
      },
      styles: {
        root: {
          border: "2px solid var(--app-border)",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.05em",
        },
      },
      vars: (_theme, props) => {
        // Filled (default): sempre preto com texto branco
        if (!props.variant || props.variant === "filled") {
          return {
            root: {
              "--button-bg": "var(--app-button-filled-bg)",
              "--button-hover": "var(--app-button-filled-hover)",
              "--button-color": "var(--app-button-filled-text)",
              "--button-bd": "2px solid var(--app-button-filled-bg)",
            },
          };
        }
        // Outline: transparente com borda e texto escuros
        if (props.variant === "outline") {
          return {
            root: {
              "--button-bg": "transparent",
              "--button-hover": "var(--app-button-outline-hover)",
              "--button-color": "var(--app-button-outline-text)",
              "--button-bd": "2px solid var(--app-border)",
            },
          };
        }
        // Subtle: sem borda, apenas hover
        if (props.variant === "subtle") {
          return {
            root: {
              "--button-bg": "transparent",
              "--button-hover": "var(--app-button-subtle-hover)",
              "--button-color": "var(--app-button-subtle-text)",
              "--button-bd": "2px solid transparent",
            },
          };
        }
        // Light: fundo suave
        if (props.variant === "light") {
          return {
            root: {
              "--button-bg": "var(--app-button-light-bg)",
              "--button-hover": "var(--app-button-light-hover)",
              "--button-color": "var(--app-button-light-text)",
              "--button-bd": "2px solid transparent",
            },
          };
        }

        return { root: {} };
      },
    }),

    Paper: Paper.extend({
      defaultProps: {
        radius: 0,
        withBorder: true,
      },
      styles: {
        root: {
          borderWidth: "2px",
          borderColor: "var(--app-border)",
        },
      },
    }),

    Card: Card.extend({
      defaultProps: {
        radius: 0,
        withBorder: true,
      },
      styles: {
        root: {
          borderWidth: "2px",
          borderColor: "var(--app-border)",
        },
      },
    }),

    TextInput: TextInput.extend({
      defaultProps: {
        radius: 0,
      },
      styles: {
        input: {
          borderWidth: "2px",
          borderColor: "var(--app-border)",
        },
        label: {
          fontWeight: 700,
          textTransform: "uppercase",
          fontSize: "var(--mantine-font-size-xs)",
          letterSpacing: "0.03em",
          marginBottom: "4px",
        },
      },
    }),

    PasswordInput: PasswordInput.extend({
      defaultProps: {
        radius: 0,
      },
      styles: {
        input: {
          borderWidth: "2px",
          borderColor: "var(--app-border)",
        },
        label: {
          fontWeight: 700,
          textTransform: "uppercase",
          fontSize: "var(--mantine-font-size-xs)",
          letterSpacing: "0.03em",
          marginBottom: "4px",
        },
      },
    }),

    Textarea: Textarea.extend({
      defaultProps: {
        radius: 0,
      },
      styles: {
        input: {
          borderWidth: "2px",
          borderColor: "var(--app-border)",
        },
        label: {
          fontWeight: 700,
          textTransform: "uppercase",
          fontSize: "var(--mantine-font-size-xs)",
          letterSpacing: "0.03em",
          marginBottom: "4px",
        },
      },
    }),

    Select: Select.extend({
      defaultProps: {
        radius: 0,
      },
      styles: {
        input: {
          borderWidth: "2px",
          borderColor: "var(--app-border)",
        },
        label: {
          fontWeight: 700,
          textTransform: "uppercase",
          fontSize: "var(--mantine-font-size-xs)",
          letterSpacing: "0.03em",
          marginBottom: "4px",
        },
      },
    }),

    // Base dos selects próprios (InfiniteSelect)
    InputBase: InputBase.extend({
      defaultProps: {
        radius: 0,
      },
      styles: {
        input: {
          borderWidth: "2px",
          borderColor: "var(--app-border)",
        },
        label: {
          fontWeight: 700,
          textTransform: "uppercase",
          fontSize: "var(--mantine-font-size-xs)",
          letterSpacing: "0.03em",
          marginBottom: "4px",
        },
      },
    }),

    NumberInput: NumberInput.extend({
      defaultProps: {
        radius: 0,
      },
      styles: {
        input: {
          borderWidth: "2px",
          borderColor: "var(--app-border)",
        },
        label: {
          fontWeight: 700,
          textTransform: "uppercase",
          fontSize: "var(--mantine-font-size-xs)",
          letterSpacing: "0.03em",
          marginBottom: "4px",
        },
      },
    }),

    Badge: Badge.extend({
      defaultProps: {
        radius: 0,
        variant: "outline",
      },
      styles: {
        root: {
          borderWidth: "2px",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.03em",
        },
      },
    }),

    Table: Table.extend({
      defaultProps: {
        withRowBorders: true,
        withColumnBorders: false,
        withTableBorder: true,
      },
      styles: {
        table: {
          fontSize: "var(--mantine-font-size-md)",
          borderWidth: "2px",
          borderColor: "var(--app-border)",
        },
        th: {
          fontWeight: 700,
          textTransform: "uppercase",
          // Mesmo tamanho do UnstyledButton das colunas ordenáveis
          fontSize: "var(--mantine-font-size-md)",
          letterSpacing: "0.04em",
          borderBottomWidth: "2px",
          borderColor: "var(--app-border)",
        },
        tr: {
          borderColor: "var(--app-border-subtle)",
        },
      },
    }),

    NavLink: NavLink.extend({
      styles: {
        root: {
          borderRadius: 0,
          fontWeight: 600,
        },
        label: {
          fontSize: "var(--mantine-font-size-md)",
        },
      },
    }),

    // A cor da borda fica em index.css: estilo inline venceria o [data-active]
    Pagination: Pagination.extend({
      vars: () => ({
        root: {
          "--pagination-active-bg": "var(--app-button-filled-bg)",
          "--pagination-active-color": "var(--app-button-filled-text)",
        },
      }),
      styles: {
        control: {
          borderWidth: "2px",
          borderRadius: 0,
          fontWeight: 700,
        },
      },
    }),

    Divider: Divider.extend({
      styles: {
        root: {
          borderTopWidth: "2px",
          borderColor: "var(--app-border-subtle)",
        },
      },
    }),

    Modal: Modal.extend({
      defaultProps: {
        radius: 0,
      },
      styles: {
        content: {
          borderWidth: "2px",
          borderColor: "var(--app-border)",
        },
      },
    }),

    Menu: Menu.extend({
      styles: {
        dropdown: {
          borderWidth: "2px",
          borderColor: "var(--app-border)",
          borderRadius: 0,
        },
        item: {
          borderRadius: 0,
          fontSize: "var(--mantine-font-size-sm)",
        },
      },
    }),

    AppShell: AppShell.extend({
      styles: {
        header: {
          borderBottomWidth: "2px",
          borderColor: "var(--app-border)",
        },
        navbar: {
          borderRightWidth: "2px",
          borderColor: "var(--app-border)",
        },
      },
    }),

    Anchor: Anchor.extend({
      defaultProps: {
        underline: "always",
      },
      styles: {
        root: {
          fontWeight: 700,
        },
      },
    }),

    Title: Title.extend({
      styles: {
        root: {
          textTransform: "uppercase",
          letterSpacing: "-0.02em",
        },
      },
    }),
  },
});

/**
 * ─── RESOLVEDOR DE VARIÁVEIS CSS ───────────────────────
 *
 * Variáveis semânticas que apontam para valores da paleta.
 * É a ponte entre a paleta crua e os componentes.
 * Toda decisão de cor no app deve referenciar
 * estas variáveis.
 *
 * Convenção de nomes:
 *   --app-{categoria}-{modificador}
 *
 * Categorias:
 *   bg       — superfícies de fundo
 *   text     — cores de texto
 *   border   — linhas estruturais
 *   accent   — ênfase / destaques
 *   state    — erro, sucesso, aviso
 *
 * Modificadores (escala progressiva):
 *   (nenhum) — uso padrão / principal
 *   subtle   — mais claro / menos proeminente
 *   strong   — mais escuro / mais proeminente
 *   inverse  — contraste invertido (para áreas preenchidas)
 */
export const cssVarResolver: CSSVariablesResolver = () => ({
  variables: {},
  light: {
    // ─── FUNDOS ──────────────────────────────────────
    "--app-bg": "var(--mantine-color-gray-0)",
    "--app-bg-subtle": "var(--mantine-color-gray-1)",
    "--app-bg-strong": "var(--mantine-color-gray-2)",
    "--app-bg-inverse": "var(--mantine-color-gray-9)",

    // ─── TEXTO ───────────────────────────────────────
    "--app-text": "var(--mantine-color-gray-9)",
    "--app-text-subtle": "var(--mantine-color-gray-5)",
    "--app-text-strong": "var(--mantine-color-gray-9)",
    "--app-text-inverse": "var(--mantine-color-gray-0)",
    "--app-text-disabled": "var(--mantine-color-gray-3)",

    // ─── BORDAS ──────────────────────────────────────
    "--app-border": "var(--mantine-color-gray-9)",
    "--app-border-subtle": "var(--mantine-color-gray-2)",
    "--app-border-strong": "var(--mantine-color-gray-9)",

    // ─── DESTAQUES ───────────────────────────────────
    "--app-accent-bg": "var(--mantine-color-gray-9)",
    "--app-accent-text": "var(--mantine-color-gray-0)",
    "--app-accent-hover": "var(--mantine-color-gray-7)",

    // ─── ESTADO ──────────────────────────────────────
    "--app-state-error": "#C92A2A",
    "--app-state-success": "#2B8A3E",
    "--app-state-warning": "#E67700",

    // ─── SUPERFÍCIES ─────────────────────────────────
    "--app-surface-selected": "var(--mantine-color-gray-2)",
    "--app-surface-hover": "var(--mantine-color-gray-1)",

    // ─── VARIANTES DE BOTÃO ──────────────────────────
    // Filled: preto com texto branco (sempre)
    "--app-button-filled-bg": "var(--mantine-color-gray-9)",
    "--app-button-filled-hover": "var(--mantine-color-gray-7)",
    "--app-button-filled-text": "var(--mantine-color-gray-0)",
    // Outline: transparente com borda preta
    "--app-button-outline-hover": "var(--mantine-color-gray-1)",
    "--app-button-outline-text": "var(--mantine-color-gray-9)",
    // Subtle: sem borda, hover suave
    "--app-button-subtle-hover": "var(--mantine-color-gray-1)",
    "--app-button-subtle-text": "var(--mantine-color-gray-9)",
    // Light: fundo claro
    "--app-button-light-bg": "var(--mantine-color-gray-1)",
    "--app-button-light-hover": "var(--mantine-color-gray-2)",
    "--app-button-light-text": "var(--mantine-color-gray-9)",

    // ─── SELETOR DE CONTEXTO ─────────────────────────
    "--app-ctx-switcher-bg": "var(--mantine-color-gray-1)",

    // ─── SOBRESCRITAS DO MANTINE ─────────────────────
    "--mantine-color-body": "var(--mantine-color-gray-0)",
    "--mantine-color-text": "var(--mantine-color-gray-9)",
    "--mantine-color-dimmed": "var(--mantine-color-gray-5)",
    "--mantine-color-error": "#C92A2A",
    "--mantine-color-default-border": "var(--mantine-color-gray-9)",
  },
  dark: {
    // ─── FUNDOS ──────────────────────────────────────
    "--app-bg": "var(--mantine-color-gray-8)",
    "--app-bg-subtle": "var(--mantine-color-gray-7)",
    "--app-bg-strong": "var(--mantine-color-gray-6)",
    "--app-bg-inverse": "var(--mantine-color-gray-0)",

    // ─── TEXTO ───────────────────────────────────────
    "--app-text": "var(--mantine-color-gray-1)",
    "--app-text-subtle": "var(--mantine-color-gray-4)",
    "--app-text-strong": "var(--mantine-color-gray-0)",
    "--app-text-inverse": "var(--mantine-color-gray-9)",
    "--app-text-disabled": "var(--mantine-color-gray-6)",

    // ─── BORDAS ──────────────────────────────────────
    "--app-border": "var(--mantine-color-gray-4)",
    "--app-border-subtle": "var(--mantine-color-gray-6)",
    "--app-border-strong": "var(--mantine-color-gray-2)",

    // ─── DESTAQUES ───────────────────────────────────
    "--app-accent-bg": "var(--mantine-color-gray-0)",
    "--app-accent-text": "var(--mantine-color-gray-9)",
    "--app-accent-hover": "var(--mantine-color-gray-3)",

    // ─── ESTADO ──────────────────────────────────────
    "--app-state-error": "#FF6B6B",
    "--app-state-success": "#51CF66",
    "--app-state-warning": "#FCC419",

    // ─── SUPERFÍCIES ─────────────────────────────────
    "--app-surface-selected": "var(--mantine-color-gray-6)",
    "--app-surface-hover": "var(--mantine-color-gray-7)",

    // ─── VARIANTES DE BOTÃO ──────────────────────────
    // Filled: preto com texto branco (mantém consistência)
    "--app-button-filled-bg": "var(--mantine-color-gray-9)",
    "--app-button-filled-hover": "var(--mantine-color-gray-7)",
    "--app-button-filled-text": "var(--mantine-color-gray-0)",
    // Outline: transparente com borda clara
    "--app-button-outline-hover": "var(--mantine-color-gray-7)",
    "--app-button-outline-text": "var(--mantine-color-gray-1)",
    // Subtle: sem borda, hover suave
    "--app-button-subtle-hover": "var(--mantine-color-gray-7)",
    "--app-button-subtle-text": "var(--mantine-color-gray-1)",
    // Light: fundo escuro suave
    "--app-button-light-bg": "var(--mantine-color-gray-7)",
    "--app-button-light-hover": "var(--mantine-color-gray-6)",
    "--app-button-light-text": "var(--mantine-color-gray-1)",

    // ─── SELETOR DE CONTEXTO ─────────────────────────
    "--app-ctx-switcher-bg": "var(--mantine-color-gray-7)",

    // ─── SOBRESCRITAS DO MANTINE ─────────────────────
    "--mantine-color-body": "var(--mantine-color-gray-8)",
    "--mantine-color-text": "var(--mantine-color-gray-1)",
    "--mantine-color-dimmed": "var(--mantine-color-gray-4)",
    "--mantine-color-error": "#FF6B6B",
    "--mantine-color-default-border": "var(--mantine-color-gray-1)",
  },
});
