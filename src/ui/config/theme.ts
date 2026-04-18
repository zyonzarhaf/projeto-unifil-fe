import { createTheme } from "@mantine/core";

export const theme = createTheme({
  autoContrast: true,
  luminanceThreshold: 0.64,
  primaryColor: "gray",
  primaryShade: { light: 9, dark: 0 },
  black: "#000",
  white: "#fff",
  fontFamily: "'Courier New', Courier, monospace",
  headings: {
    fontFamily: "'Courier New', Courier, monospace",
    fontWeight: "900",
    sizes: {
      h1: { fontSize: "2.5rem", lineHeight: "1.1" },
      h2: { fontSize: "2rem", lineHeight: "1.2" },
      h3: { fontSize: "1.5rem", lineHeight: "1.3" },
      h4: { fontSize: "1.25rem", lineHeight: "1.3" },
      h5: { fontSize: "1.125rem", lineHeight: "1.4" },
      h6: { fontSize: "1rem", lineHeight: "1.4" },
    },
  },
  fontSizes: {
    xs: "0.75rem",
    sm: "0.875rem",
    md: "1rem",
    lg: "1.125rem",
    xl: "1.25rem",
  },
  radius: {
    xs: "0",
    sm: "0",
    md: "0",
    lg: "0",
    xl: "0",
  },
  defaultRadius: 0,
  shadows: {
    xs: "none",
    sm: "none",
    md: "none",
    lg: "none",
    xl: "none",
  },
  cursorType: "pointer",
  components: {
    Paper: {
      defaultProps: { shadow: "none", radius: 0 },
      styles: () => ({ root: { border: "var(--brutal-border)" } }),
    },
    Button: {
      defaultProps: { radius: 0, variant: "outline" },
      styles: () => ({
        root: {
          fontWeight: 700,
          textTransform: "uppercase" as const,
          letterSpacing: "0.05em",
        },
      }),
    },
    ActionIcon: {
      defaultProps: { radius: 0, variant: "outline" },
    },
    TextInput: {
      defaultProps: { radius: 0 },
      styles: () => ({ input: { border: "var(--brutal-border)" } }),
    },
    PasswordInput: {
      defaultProps: { radius: 0 },
      styles: () => ({ input: { border: "var(--brutal-border)" } }),
    },
    Textarea: {
      defaultProps: { radius: 0 },
      styles: () => ({ input: { border: "var(--brutal-border)" } }),
    },
    Select: {
      defaultProps: { radius: 0 },
      styles: () => ({ input: { border: "var(--brutal-border)" } }),
    },
    NumberInput: {
      defaultProps: { radius: 0 },
      styles: () => ({ input: { border: "var(--brutal-border)" } }),
    },
    Table: {
      styles: () => ({
        table: { borderCollapse: "collapse" as const, border: "var(--brutal-border)" },
        th: {
          border: "var(--brutal-border)",
          fontWeight: 900,
          textTransform: "uppercase" as const,
          letterSpacing: "0.03em",
          fontSize: "0.75rem",
        },
        td: { border: "var(--brutal-border)" },
      }),
    },
    Badge: {
      defaultProps: { radius: 0, variant: "outline" },
      styles: () => ({
        root: {
          fontWeight: 900,
          textTransform: "uppercase" as const,
          letterSpacing: "0.05em",
        },
      }),
    },
    Modal: {
      defaultProps: { radius: 0 },
      styles: () => ({
        content: { border: "var(--brutal-border)" },
        header: { fontWeight: 900 },
      }),
    },
    Menu: {
      styles: () => ({
        dropdown: { border: "var(--brutal-border)", borderRadius: 0 },
      }),
    },
    Notification: {
      defaultProps: { radius: 0 },
      styles: () => ({ root: { border: "var(--brutal-border)" } }),
    },
    NavLink: {
      styles: () => ({
        root: { borderRadius: 0 },
      }),
    },
    Avatar: {
      defaultProps: {
        radius: 0,
      },
    },
    Divider: {
      styles: () => ({
        root: {
          borderTopWidth: "2px",
          borderColor: "var(--mantine-color-text)",
        },
      }),
    },
    Alert: {
      defaultProps: { radius: 0, variant: "outline" },
      styles: () => ({ root: { border: "var(--brutal-border)" } }),
    },
    ThemeIcon: {
      defaultProps: { radius: 0, variant: "outline" },
    },
    Switch: {
      defaultProps: { radius: 0 },
      styles: () => ({
        track: {
          borderRadius: 0,
          border: "var(--brutal-border)",
        },
        thumb: {
          borderRadius: 0,
          border: "var(--brutal-border)",
        },
      }),
    },
    Pagination: {
      styles: () => ({
        control: {
          borderRadius: 0,
          border: "var(--brutal-border)",
        },
      }),
    },
  },
});

export const cssVarResolver = () => ({
  variables: {},
  light: {
    "--mantine-color-text": "#000",
    "--mantine-color-body": "#fff",
    "--mantine-color-dimmed": "#555",
    "--brutal-border": "2px solid #000",
    "--brutal-header-bg": "#000",
    "--brutal-header-text": "#fff",
  },
  dark: {
    "--mantine-color-text": "#fff",
    "--mantine-color-body": "#1a1a1a",
    "--mantine-color-dimmed": "#aaa",
    "--brutal-border": "1px solid #555",
    "--brutal-header-bg": "#1a1a1a",
    "--brutal-header-text": "#fff",
  },
});
