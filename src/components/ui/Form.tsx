import type { ReactElement } from "react";
import type { ButtonProps } from "react-aria-components/Button";
import type { FieldErrorProps } from "react-aria-components/FieldError";
import type { FormProps } from "react-aria-components/Form";
import type { LabelProps } from "react-aria-components/Label";
import { Button } from "react-aria-components/Button";
import { FieldError as RACFieldError } from "react-aria-components/FieldError";
import { Form as RACForm } from "react-aria-components/Form";
import { Label as RACLabel } from "react-aria-components/Label";

/// ref: https://react-aria.adobe.com/Form

export function Form(props: FormProps): ReactElement {
  return <RACForm {...props} />;
}

export function Label(props: LabelProps): ReactElement {
  return <RACLabel {...props} />;
}

export function FieldError(props: FieldErrorProps): ReactElement {
  return <RACFieldError {...props} />;
}

export function FieldButton(props: ButtonProps): ReactElement {
  return <Button {...props} className="field-Button" />;
}
