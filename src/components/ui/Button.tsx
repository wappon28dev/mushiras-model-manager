import type { ReactElement } from "react";
import type { ButtonProps as RACButtonProps } from "react-aria-components";
import { clsx } from "clsx";
import { cva } from "panda/css";
import { styled as p } from "panda/jsx";
import { composeRenderProps, Button as RACButton } from "react-aria-components";
import { IconText } from "@/components/IconText";

export const cvaButton = cva({
  base: {
    rounded: "md",
    appearance: "none",
    h: "8",
    px: "0",
    py: "3",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
  },
});

/// ref: https://react-aria.adobe.com/Button

type ButtonProps = {
  /**
   * The visual style of the button (Vanilla CSS implementation specific).
   * @default 'primary'
   */
  variant?: "primary" | "secondary" | "quiet";
} & RACButtonProps;

function _Button(props: ButtonProps): ReactElement {
  return (
    <RACButton
      {...props}
      className={clsx("react-aria-Button button-base", props.className)}
      data-variant={props.variant || "primary"}
    >
      {composeRenderProps(props.children, (children, { isPending }) => (
        <IconText
          icon={isPending ? <IconSvgSpinnersRingResize /> : <></>}
        >
          {children}
        </IconText>
      ))}
    </RACButton>
  );
}

///

export const Button = p(_Button, cvaButton);
