import { defineSlotRecipe } from "@pandacss/dev";
import { getRecipeName } from "@/lib/utils/panda";

export const mrzProgressBar = defineSlotRecipe({
  className: getRecipeName("progressBar"),
  slots: ["ProgressBar", "Label", "Value", "Track", "Fill"],
  base: {
    ProgressBar: {
      "display": "grid",
      "gridTemplateAreas": `
        "label value"
        "track track"
      `,
      "gridTemplateColumns": "1fr auto",
      "gap": "1.5",
      "w": "full",

      // Indeterminate state
      "&:not([aria-valuenow])": {
        "& .mrz-progressBar__Fill": {
          w: "50%",
          animation: "indeterminate 2.5s linear infinite",
          transition: "none",
          willChange: "transform",
        },
      },

    },
    Label: {
      gridArea: "label",
      fontSize: "sm",
      fontWeight: "medium",
      color: "mrz-outline",
    },
    Value: {
      gridArea: "value",
      fontSize: "sm",
      color: "mrz-onSurfaceVariant",
      fontFamily: "mono",
    },
    Track: {
      gridArea: "track",
      h: "2",
      bg: "mrz-surfaceVariant",
      borderRadius: "full",
      overflow: "hidden",
    },
    Fill: {
      h: "full",
      bg: "mrz-primary",
      borderRadius: "full",
      transition: "width 0.2s ease-out, background-color 0.2s ease-out",
      willChange: "width background-color",
      w: "var(--percent)",
    },
  },
  variants: {
    size: {
      sm: {
        Track: { h: "1.5" },
        Label: { fontSize: "xs" },
        Value: { fontSize: "xs" },
      },
      md: {
        Track: { h: "2" },
        Label: { fontSize: "sm" },
        Value: { fontSize: "sm" },
      },
      lg: {
        Track: { h: "3" },
        Label: { fontSize: "md" },
        Value: { fontSize: "md" },
      },
    },
    status: {
      success: {
        Track: {
          animation: "1s ease-out forwards",
          animationName: "fadeOut",
          animationDelay: "2s",
        },
      },
      error: {
        Fill: {
          bg: "mrz-error",
        },
      },
    },
  },
  defaultVariants: {
    size: "md",
    // state: "default",
  },
  staticCss: ["*"],
});
