import type { MrzProgressBarVariantProps } from "panda/recipes";
import type { ReactElement } from "react";
import type { ProgressBarProps as RACProgressBarProps } from "react-aria-components/ProgressBar";
import { clsx } from "clsx";
import { styled as p } from "panda/jsx";
import { mrzProgressBar } from "panda/recipes";
import { ProgressBar as RACProgressBar } from "react-aria-components/ProgressBar";
import { Label } from "./Form";

/// ref: https://react-aria.adobe.com/ProgressBar

export type ProgressBarProps = {
  label?: string;
} & RACProgressBarProps & MrzProgressBarVariantProps;

function _ProgressBar({ label, className, ...props }: ProgressBarProps): ReactElement {
  const [progressBarProps, cssProps] = mrzProgressBar.splitVariantProps(props);
  const cls = mrzProgressBar(progressBarProps);

  return (
    <RACProgressBar {...cssProps} className={clsx(cls.ProgressBar, className)}>
      {({ percentage, valueText, isIndeterminate }) => (
        <>
          {label != null && <Label className={cls.Label}>{label}</Label>}
          <span className={cls.Value}>{valueText}</span>
          <p.div className={cls.Track}>
            <p.div
              className={cls.Fill}
              style={{ "--percent": `${isIndeterminate ? 100 : percentage}%` } as any}
            />
          </p.div>
        </>
      )}
    </RACProgressBar>
  );
}

///

export const ProgressBar = p(_ProgressBar, mrzProgressBar);
