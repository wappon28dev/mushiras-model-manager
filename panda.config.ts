import type { Preset, Tokens } from "@pandacss/dev";
import { defineConfig, definePreset } from "@pandacss/dev";
import pandaPreset from "@pandacss/preset-panda";
import { colorSemanticTokens, colorTokens } from "./src/styles/colors";
import { globalCss } from "./src/styles/global";
import { mrzButton } from "./src/components/ui/Button.style";
import { mrzProgressBar } from "./src/components/ui/ProgressBar.style";

function getDefaultPresetWithoutColor(): Preset {
  const { colors, ...rest } = pandaPreset.theme.tokens;

  return {
    ...pandaPreset,
    theme: {
      ...pandaPreset.theme,
      tokens: rest as Tokens,
    },
  };
}

const preset = definePreset({
  name: "aurora26design@0.0.0",
  theme: {
    ...getDefaultPresetWithoutColor().theme,
    tokens: {
      ...getDefaultPresetWithoutColor().theme?.tokens,
      colors: colorTokens.colors,
      fonts: {
        sans: { value: "'Noto Sans JP', 'Noto Sans', system-ui, -apple-system, sans-serif" },
        mono: { value: "'UDEV Gothic 35JPDOC', monospace" },
      },
      zIndex: {
        contentStickyContent: { value: 1 },
        header: { value: 10 },
        modal: { value: 100 },
        modalContent: { value: 110 },
      },
    },
    semanticTokens: {
      ...colorSemanticTokens,
      colors: {
        ...colorSemanticTokens.colors,
      },
    },
    keyframes: {
      ...getDefaultPresetWithoutColor().theme?.keyframes,
      fadeIn: {
        "0%": { opacity: "0" },
        "100%": { opacity: "1" },
      },
      fadeOut: {
        "0%": { opacity: "1" },
        "100%": { opacity: "0" },
      },
      indeterminate: {
        "0%": { transform: "translateX(-100%)", animationTimingFunction: "ease-in-out" },
        "15%": { transform: "translateX(-100%)", animationTimingFunction: "ease-in-out" },
        "66.66%": { transform: "translateX(200%)", animationTimingFunction: "step-end" },
        "66.67%": { transform: "translateX(-100%)", animationTimingFunction: "ease-in-out" },
        "100%": { transform: "translateX(200%)" },
      },
    },
    recipes: {
      mrzButton,
      mrzProgressBar,
    },
  },
});

// ref: https://panda-css.com/docs/installation/astro#configure-the-content
export default defineConfig({
  preflight: true,
  include: ["./src/**/*.{ts,tsx,js,jsx,astro}", "./pages/**/*.{ts,tsx,js,jsx,astro}"],
  exclude: [],
  globalCss,
  presets: [preset],
  theme: {
    extend: {
      breakpoints: {
        "3xl": "1664px",
      },
    },
  },
  outdir: "panda",
  jsxFramework: "react",
});
