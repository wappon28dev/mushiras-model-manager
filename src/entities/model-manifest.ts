import prettyBytes from "pretty-bytes";
import { type } from "@/lib/utils/arktype";
import { createValObj, createValObjInstance } from "@/lib/utils/val-obj";

const SCHEMA = type({
  date: "string.date",
  enabled: "boolean",
  modelId: "string",
  size: "number",
});
export type ModelManifestVal = typeof SCHEMA.infer;

const CURRENT = {
  date: "2026-06-14",
  enabled: true,
  modelId: "model-123",
  size: 34359685,
} satisfies ModelManifestVal;

const __ModelManifest = createValObjInstance<ModelManifestVal>().extends(
  (d) => ({
    toSizeString: () => prettyBytes(d.size),
    getVersionString: () => `v${d.date.replaceAll("-", ".")}`,
  }),
);

export const ModelManifest = createValObj(SCHEMA, __ModelManifest).extends({
  CURRENT,
});
export type ModelManifest = ReturnType<typeof __ModelManifest>;
