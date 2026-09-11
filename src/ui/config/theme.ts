import {
  Anchor,
  AppShell,
  Badge,
  Button,
  Card,
  createTheme,
  type CSSVariablesResolver,
  Divider,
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
 * BRUTALIST DESIGN SYSTEM
 *
 * Principles:
 * - Raw, unpolished aesthetic: zero border-radius, hard edges
 * - High contrast: black on white, white on black
 * - Monospace typography: mechanical, utilitarian feel
 * - Offset shadows: solid, no blur — like cut paper
 * - Heavy borders: 2px solid, unmistakable structural lines
 * - Uppercase transforms: industrial labeling
 * - Tight spacing: dense, functional layout
 *
 * Palette philosophy:
 * A 10-step grayscale with intentional gaps for contrast.
 * Steps 0-2 are light surfaces, 3-4 are mid tones,
 * 5-6 are structural grays, 7-9 are dark anchors.
 */

export const theme = createTheme({
  /**
   * ─── COLOR PALETTE ───────────────────────────────────
   * Grayscale with clear progression from paper-white
   * to ink-black. Each shade has a defined role.
   */
  colors: {
    gray: [
      "#FFFFFF", // 0 - pure white / light bg
      "#F5F5F5", // 1 - off-white / light surface
      "#E8E8E8", // 2 - light border / divider light
      "#C4C4C4", // 3 - mid-light / disabled text
      "#9E9E9E", // 4 - mid gray / placeholder
      "#6B6B6B", // 5 - mid-dark / secondary text
      "#424242", // 6 - dark gray / strong text dark mode
      "#2B2B2B", // 7 - near-black / dark surface
      "#1A1A1A", // 8 - deep black / dark bg
      "#000000", // 9 - pure black / ink
    ],
  },

  /**
   * ─── PRIMARY COLOR ───────────────────────────────────
   * Gray as primary with dark shades for both modes.
   * Light: gray[9] (black), Dark: gray[8] (deep black).
   * autoContrast handles text color automatically.
   */
  primaryColor: "gray",
  primaryShade: { light: 9, dark: 8 },
  autoContrast: true,
  luminanceThreshold: 0.64,
  black: "#000000",
  white: "#FFFFFF",

  /**
   * ─── TYPOGRAPHY ──────────────────────────────────────
   * Monospace: raw, mechanical, utilitarian.
   * Font sizes are tight — brutalism doesn't whisper.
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
   * ─── SPACING ─────────────────────────────────────────
   * Tight and functional. Brutalism is dense.
   */
  spacing: {
    xs: "0.375rem",
    sm: "0.625rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2.25rem",
  },

  /**
   * ─── BORDER RADIUS ───────────────────────────────────
   * Zero. Everywhere. No softness allowed.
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
   * ─── SHADOWS ─────────────────────────────────────────
   * Solid offset shadows — no blur, no spread.
   * Like a piece of paper lifted off the desk.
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
   * ─── COMPONENT OVERRIDES ─────────────────────────────
   * Every component receives the brutalist treatment.
   * Borders are structural. Typography is commanding.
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
          fontSize: "var(--mantine-font-size-xs)",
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
          textTransform: "uppercase",
          letterSpacing: "0.02em",
        },
      },
    }),

    Pagination: Pagination.extend({
      styles: {
        control: {
          borderWidth: "2px",
          borderColor: "var(--app-border)",
          borderRadius: 0,
          fontWeight: 700,
          "&[data-active]": {
            backgroundColor: "var(--app-button-filled-bg)",
            color: "var(--app-button-filled-text)",
            borderColor: "var(--app-button-filled-bg)",
          },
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
 * ─── CSS VARIABLES RESOLVER ────────────────────────────
 *
 * Semantic variables that point to palette values.
 * This is the bridge between the raw palette and
 * the components. Every color decision in the app
 * should reference these variables.
 *
 * Naming convention:
 *   --app-{category}-{modifier}
 *
 * Categories:
 *   bg       — background surfaces
 *   text     — text colors
 *   border   — structural lines
 *   accent   — emphasis / highlights
 *   state    — error, success, warning
 *
 * Modifiers (progressive scale):
 *   (none)   — default / primary usage
 *   subtle   — lighter / less prominent
 *   strong   — darker / more prominent
 *   inverse  — flipped contrast (for filled areas)
 */
export const cssVarResolver: CSSVariablesResolver = () => ({
  variables: {},
  light: {
    // ─── BACKGROUNDS ─────────────────────────────────
    "--app-bg": "var(--mantine-color-gray-0)",
    "--app-bg-subtle": "var(--mantine-color-gray-1)",
    "--app-bg-strong": "var(--mantine-color-gray-2)",
    "--app-bg-inverse": "var(--mantine-color-gray-9)",

    // ─── TEXT ────────────────────────────────────────
    "--app-text": "var(--mantine-color-gray-9)",
    "--app-text-subtle": "var(--mantine-color-gray-5)",
    "--app-text-strong": "var(--mantine-color-gray-9)",
    "--app-text-inverse": "var(--mantine-color-gray-0)",
    "--app-text-disabled": "var(--mantine-color-gray-3)",

    // ─── BORDERS ─────────────────────────────────────
    "--app-border": "var(--mantine-color-gray-9)",
    "--app-border-subtle": "var(--mantine-color-gray-2)",
    "--app-border-strong": "var(--mantine-color-gray-9)",

    // ─── ACCENTS ─────────────────────────────────────
    "--app-accent-bg": "var(--mantine-color-gray-9)",
    "--app-accent-text": "var(--mantine-color-gray-0)",
    "--app-accent-hover": "var(--mantine-color-gray-7)",

    // ─── STATE ───────────────────────────────────────
    "--app-state-error": "#C92A2A",
    "--app-state-success": "#2B8A3E",
    "--app-state-warning": "#E67700",

    // ─── SURFACES ────────────────────────────────────
    "--app-surface-selected":
      "var(--mantine-color-gray-2)",
    "--app-surface-hover": "var(--mantine-color-gray-1)",

    // ─── BUTTON VARIANTS ─────────────────────────────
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

    // ─── CONTEXT SWITCHER ────────────────────────────
    "--app-ctx-switcher-bg": "var(--mantine-color-gray-1)",

    // ─── MANTINE OVERRIDES ───────────────────────────
    "--mantine-color-body": "var(--mantine-color-gray-0)",
    "--mantine-color-text": "var(--mantine-color-gray-9)",
    "--mantine-color-dimmed":
      "var(--mantine-color-gray-5)",
    "--mantine-color-error": "#C92A2A",
    "--mantine-color-default-border":
      "var(--mantine-color-gray-9)",
  },
  dark: {
    // ─── BACKGROUNDS ─────────────────────────────────
    "--app-bg": "var(--mantine-color-gray-8)",
    "--app-bg-subtle": "var(--mantine-color-gray-7)",
    "--app-bg-strong": "var(--mantine-color-gray-6)",
    "--app-bg-inverse": "var(--mantine-color-gray-0)",

    // ─── TEXT ────────────────────────────────────────
    "--app-text": "var(--mantine-color-gray-1)",
    "--app-text-subtle": "var(--mantine-color-gray-4)",
    "--app-text-strong": "var(--mantine-color-gray-0)",
    "--app-text-inverse": "var(--mantine-color-gray-9)",
    "--app-text-disabled": "var(--mantine-color-gray-6)",

    // ─── BORDERS ─────────────────────────────────────
    "--app-border": "var(--mantine-color-gray-4)",
    "--app-border-subtle": "var(--mantine-color-gray-6)",
    "--app-border-strong": "var(--mantine-color-gray-2)",

    // ─── ACCENTS ─────────────────────────────────────
    "--app-accent-bg": "var(--mantine-color-gray-0)",
    "--app-accent-text": "var(--mantine-color-gray-9)",
    "--app-accent-hover": "var(--mantine-color-gray-3)",

    // ─── STATE ───────────────────────────────────────
    "--app-state-error": "#FF6B6B",
    "--app-state-success": "#51CF66",
    "--app-state-warning": "#FCC419",

    // ─── SURFACES ────────────────────────────────────
    "--app-surface-selected":
      "var(--mantine-color-gray-6)",
    "--app-surface-hover": "var(--mantine-color-gray-7)",

    // ─── BUTTON VARIANTS ─────────────────────────────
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

    // ─── CONTEXT SWITCHER ────────────────────────────
    "--app-ctx-switcher-bg": "var(--mantine-color-gray-7)",

    // ─── MANTINE OVERRIDES ───────────────────────────
    "--mantine-color-body": "var(--mantine-color-gray-8)",
    "--mantine-color-text": "var(--mantine-color-gray-1)",
    "--mantine-color-dimmed":
      "var(--mantine-color-gray-4)",
    "--mantine-color-error": "#FF6B6B",
    "--mantine-color-default-border":
      "var(--mantine-color-gray-1)",
  },
});
