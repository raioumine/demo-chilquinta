export const semanticTokens = {
  colors: {
    bg: {
      canvas: {
        value: { _light: "{colors.chilquinta.light}", _dark: "{colors.electric.navy}" },
      },
      surface: {
        value: {
          _light: "rgba(255, 255, 255, 0.8)",
          _dark: "rgba(10, 22, 40, 0.7)",
        },
      },
      muted: {
        value: { _light: "{colors.slate.100}", _dark: "{colors.slate.900}" },
      },
    },
    fg: {
      default: {
        value: { _light: "{colors.slate.700}", _dark: "{colors.slate.200}" },
      },
      muted: {
        value: { _light: "{colors.slate.600}", _dark: "{colors.slate.400}" },
      },
      accent: {
        value: { _light: "{colors.chilquinta.blue}", _dark: "{colors.cyan.400}" },
      },
      inverted: {
        value: { _light: "white", _dark: "{colors.slate.900}" },
      },
      brand: {
        value: "{colors.brand.primary}",
      },
    },
    border: {
      subtle: {
        value: {
          _light: "rgba(0, 0, 0, 0.08)",
          _dark: "rgba(0, 180, 216, 0.12)",
        },
      },
    },
    brand: {
      primary: { value: "{colors.chilquinta.blue}" },
      secondary: { value: "{colors.chilquinta.cyan}" },
      accent: { value: "{colors.electric.bolt}" },
    },
    status: {
      success: {
        value: { _light: "{colors.green.600}", _dark: "{colors.green.400}" },
      },
      info: {
        value: { _light: "{colors.blue.500}", _dark: "{colors.cyan.400}" },
      },
      warning: {
        value: { _light: "{colors.orange.600}", _dark: "{colors.orange.400}" },
      },
      error: {
        value: { _light: "{colors.red.600}", _dark: "{colors.red.400}" },
      },
      bg: {
        success: {
          value: { _light: "{colors.green.50}", _dark: "rgba(34, 197, 94, 0.15)" },
        },
        info: {
          value: { _light: "{colors.blue.50}", _dark: "rgba(0, 84, 166, 0.15)" },
        },
        warning: {
          value: { _light: "{colors.orange.50}", _dark: "rgba(245, 158, 11, 0.15)" },
        },
        error: {
          value: { _light: "{colors.red.50}", _dark: "rgba(239, 68, 68, 0.15)" },
        },
      },
    },
    button: {
      primary: {
        bg: { value: "{colors.brand.primary}" },
        hover: {
          value: {
            _light: "color-mix(in srgb, {colors.brand.primary}, white 15%)",
            _dark: "color-mix(in srgb, {colors.brand.primary}, white 12%)",
          },
        },
        fg: { value: "white" },
      },
      secondary: {
        bg: { value: "transparent" },
        hover: {
          value: {
            _light: "color-mix(in srgb, {colors.brand.secondary}, transparent 92%)",
            _dark: "color-mix(in srgb, {colors.brand.secondary}, transparent 88%)",
          },
        },
        fg: { value: "{colors.brand.secondary}" },
        border: { value: "{colors.brand.secondary}" },
      },
      accent: {
        bg: { value: "{colors.brand.accent}" },
        hover: {
          value: {
            _light: "color-mix(in srgb, {colors.brand.accent}, white 15%)",
            _dark: "color-mix(in srgb, {colors.brand.accent}, white 12%)",
          },
        },
        fg: { value: "{colors.electric.navy}" },
      },
    },
    heading: {
      primary: {
        value: { _light: "{colors.slate.900}", _dark: "white" },
      },
      secondary: {
        value: { _light: "{colors.slate.700}", _dark: "{colors.slate.200}" },
      },
    },
    description: {
      primary: {
        value: { _light: "{colors.slate.600}", _dark: "{colors.slate.400}" },
      },
      secondary: {
        value: { _light: "{colors.slate.500}", _dark: "{colors.slate.500}" },
      },
    },
  },
  shadows: {
    glass: {
      value: {
        _light: "0 8px 32px 0 rgba(0, 84, 166, 0.06)",
        _dark: "0 8px 32px 0 rgba(0, 0, 0, 0.5)",
      },
    },
  },
  gradients: {
    glass: {
      value: {
        _light: "linear-gradient(135deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.05) 100%)",
        _dark: "linear-gradient(135deg, rgba(0, 84, 166, 0.04) 0%, rgba(0, 180, 216, 0.02) 100%)",
      },
    },
  },
};
