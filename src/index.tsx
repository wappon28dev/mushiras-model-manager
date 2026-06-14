import type { ReactElement } from "react";
import { styled as p } from "panda/jsx";
import React from "react";
import ReactDOM from "react-dom/client";
import r2wc from "react-to-webcomponent";
import { type } from "@/lib/utils/arktype";
import styles from "./styles/index.css?inline";

const Props = type({
  name: "string",
});
type Props = typeof Props.infer;

export function App({ name }: Props): ReactElement {
  return (
    <>
      <style>{styles}</style>
      <p.div bg="mrz-primary" p="4">
        asdfasdfだよ〜
        {name}
      </p.div>
    </>
  );
}

const mushirasModelManager = r2wc<Props>(App, React, ReactDOM, {
  props: {
    name: "string",
  },
  shadow: "open",
});

customElements.define("mushiras-model-manager", mushirasModelManager);
