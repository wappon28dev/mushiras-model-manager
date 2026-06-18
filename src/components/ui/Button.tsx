import type { ReactElement } from "react";
import type { ButtonProps as RACButtonProps } from "react-aria-components";
import { clsx } from "clsx";
import { styled as p } from "panda/jsx";
import { mrzButton } from "panda/recipes";
import { composeRenderProps, Button as RACButton } from "react-aria-components";
import { IconText } from "@/components/IconText";

/// ref: https://react-aria.adobe.com/Button

export type ButtonProps = RACButtonProps;

export function _Button(props: ButtonProps): ReactElement {
  return (
    <RACButton
      {...props}
      className={clsx("react-aria-Button button-base", props.className)}
    >
      {composeRenderProps(props.children, (children, { isPending }) =>
        isPending
          ? (
              <IconText icon={<IconSvgSpinnersRingResize />}>
                {children}
              </IconText>
            )
          : (
              children
            ))}
    </RACButton>
  );
}

///

export const Button = p(_Button, mrzButton);
