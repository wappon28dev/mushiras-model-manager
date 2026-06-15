import type { ComponentProps, ReactElement, ReactNode } from "react";
import { HStack } from "panda/jsx";
import { match } from "ts-pattern";

export function IconText(
  {
    icon,
    children,
    iconPosition = "left",
    ...rest
  }:
    ComponentProps<typeof HStack> & {
      icon: ReactElement;
      children: ReactNode;
      iconPosition?: "left" | "right";
    },
): ReactElement {
  return (
    <HStack
      {...rest}
      alignItems="center"
      gap="1"
      style={{
        flexDirection: match(iconPosition)
          .with("left", () => "row" as const)
          .with("right", () => "row-reverse" as const)
          .exhaustive(),
      }}
    >
      {icon}
      {children}
    </HStack>
  );
}
