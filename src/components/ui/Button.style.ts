import { defineRecipe } from "@pandacss/dev";
import { getRecipeName } from "@/lib/utils/panda";

export const mrzButton = defineRecipe({
  className: getRecipeName("button"),
  base: {
    "p": "2",
    "px": "4",
    "rounded": "md",
    "cursor": "pointer",
    "_disabled": {
      cursor: "not-allowed",
      opacity: 0.4,
    },
    "_focusVisible": {
      outline: "3px solid",
      outlineOffset: "2px",
      outlineColor: "mrz-primary",
    },
    "&:not(:disabled):hover": {
      opacity: 0.9,
    },
    "&[data-pressed]": {
      scale: 0.98,
    },
  },
  variants: {
    variant: {
      primary: {
        bg: "mrz-primary",
        color: "mrz-onPrimary",
      },
      primaryLight: {
        bg: "mrz-primaryContainer",
        color: "mrz-onPrimaryContainer",
      },
      error: {
        bg: "mrz-error",
        color: "mrz-onError",
        _focusVisible: {
          outlineColor: "mrz-error",
        },
      },
      errorLight: {
        bg: "mrz-errorContainer",
        color: "mrz-onErrorContainer",
        _focusVisible: {
          outlineColor: "mrz-error",
        },
      },
      outlined: {
        outline: "1px solid",
        outlineColor: "mrz-outline",
        _focusVisible: {
          outlineOffset: "0px",
          outline: "3px solid",
          outlineColor: "mrz-primary",
        },
      },
      text: {
        bg: "colorPalette/5",
        color: "colorPalette",
      },
    },
    size: {
      sm: {
        fontSize: "sm",
        px: "2",
        py: "1",
      },
      md: {
        fontSize: "md",
      },
    },
  },
  defaultVariants: {
    variant: "primaryLight",
  },
  staticCss: ["*"],
});
