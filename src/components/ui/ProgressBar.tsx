import type { ReactElement } from "react";
import type { ProgressBarProps as RACProgressBarProps } from "react-aria-components/ProgressBar";
import { clsx } from "clsx";
import { sva } from "panda/css";
import { createStyleContext, styled as p } from "panda/jsx";
import { ProgressBar as RACProgressBar } from "react-aria-components/ProgressBar";
import { Label } from "./Form";

export const svaProgressBar = sva({
  className: "svaProgressBar",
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
        "& .svaProgressBar__Fill": {
          w: "50%",
          animation: "indeterminate 2.5s linear infinite",
        },
      },

    },
    Label: {
      gridArea: "label",
      fontSize: "sm",
      fontWeight: "medium",
      color: "mrz-onSurface",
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
      transition: "width 0.2s ease-out",
      willChange: "width",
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
  },
  defaultVariants: {
    size: "md",
  },
});

/// ref: https://react-aria.adobe.com/ProgressBar

export type ProgressBarProps = {
  label?: string;
  size?: "sm" | "md" | "lg";
} & RACProgressBarProps;

function _ProgressBar({ label, size = "md", className, ...props }: ProgressBarProps): ReactElement {
  const styles = svaProgressBar({ size });
  return (
    <RACProgressBar {...props} className={clsx(styles.ProgressBar, className)}>
      {({ percentage, valueText, isIndeterminate }) => (
        <>
          {label != null && <Label className={styles.Label}>{label}</Label>}
          <span className={styles.Value}>{valueText}</span>
          <p.div className={styles.Track}>
            <p.div
              className={styles.Fill}
              style={{ "--percent": `${isIndeterminate ? 100 : percentage}%` } as any}
            />
          </p.div>
        </>
      )}
    </RACProgressBar>
  );
}

///

const { withProvider } = createStyleContext(svaProgressBar);

export const ProgressBar = withProvider(_ProgressBar, "ProgressBar");
