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
    xs: "2px",
    sm: "4px",
    md: "6px",
    lg: "8px",
    xl: "12px",
  },
  defaultRadius: "sm",
  cursorType: "pointer",
  components: {
    Button: {
      defaultProps: {
        radius: "sm",
      },
    },
    Paper: {
      defaultProps: {
        radius: "sm",
      },
    },
    Card: {
      defaultProps: {
        radius: "sm",
      },
    },
    TextInput: {
      defaultProps: {
        radius: "sm",
      },
    },
    Select: {
      defaultProps: {
        radius: "sm",
      },
    },
    NumberInput: {
      defaultProps: {
        radius: "sm",
      },
    },
    Table: {
      defaultProps: {
        withRowBorders: true,
        withColumnBorders: false,
        withTableBorder: false,
      },
      styles: {
        table: {
          fontSize: "var(--mantine-font-size-md)",
        },
      },
    },
    NavLink: {
      styles: {
        label: {
          fontSize: "var(--mantine-font-size-md)",
        },
      },
    },
  },
});

export const cssVarResolver = () => ({
  variables: {},
  light: {
    "--mantine-color-text": "var(--mantine-color-dark-6)",
    "--mantine-color-error": "var(--mantine-color-red-6)",
    "--app-color-surface-accent": "var(--mantine-color-gray-0)",
    "--app-color-border-subtle": "var(--mantine-color-gray-3)",
    "--app-color-selected-bg": "var(--mantine-primary-color-light)",
    "--app-color-selected-border": "var(--mantine-primary-color-filled)",
  },
  dark: {
    "--mantine-color-text": "var(--mantine-color-dark-1)",
    "--mantine-color-error": "var(--mantine-color-red-4)",
    "--app-color-surface-accent": "var(--mantine-color-dark-5)",
    "--app-color-border-subtle": "var(--mantine-color-dark-4)",
    "--app-color-selected-bg": "var(--mantine-primary-color-light)",
    "--app-color-selected-border": "var(--mantine-primary-color-filled)",
  },
});
