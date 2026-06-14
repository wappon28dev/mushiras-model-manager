import type { ReactElement } from "react";
import { type } from "arktype";
import React from "react";
import ReactDOM from "react-dom/client";
import r2wc from "react-to-webcomponent";

const Props = type({
  name: "string",
});
type Props = typeof Props.infer;

function App({ name }: Props): ReactElement {
  return (
    <div style={{ backgroundColor: "lightgray", padding: "1rem" }}>
      asdfasdfだよ〜
      {name}
    </div>
  );
}

const mushirasModelManager = r2wc<Props>(App, React, ReactDOM, {
  props: {
    name: "string",
  },
});

customElements.define("mushiras-model-manager", mushirasModelManager);
