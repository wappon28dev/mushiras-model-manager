import type PostCSS from "postcss";
import pandacss from "@pandacss/dev/postcss";
import babel from "@rolldown/plugin-babel";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import AutoImport from "unplugin-auto-import/vite";
import IconsResolver from "unplugin-icons/resolver";
import Icons from "unplugin-icons/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tsconfigPaths(),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    Icons({
      compiler: "jsx",
      jsx: "react",
      // NOTE: height, width 属性に 1.2em が勝手に付与にされるのを防ぐための設定
      // 付与されると 1:1 以外のアスペクト比のアイコンが短辺に合わせて拡大縮小されてしまう
      // scale: ,
    }),
    // NOTE: インポートなしにアイコンを使用できるようにするための設定
    // ref: https://github.com/unplugin/unplugin-icons/blob/3831eb07d96e94d503df62f45512f3ca3e50cc26/README.md#auto-importing
    AutoImport({
      resolvers: [
        IconsResolver({
          prefix: "Icon",
          extension: "jsx",
        }),
      ],
    }),
  ],
  css: {
    postcss: {
      plugins: [
        pandacss as unknown as PostCSS.Plugin,
        // NOTE: PandaCSS で勧められている `autoprefixer`, `@csstools/postcss-cascade-layers` を内包している `postcss-preset-env` を使用
        // ref: https://github.com/csstools/postcss-plugins/tree/27b9126dc2f049aa20b02f7e3dbbb2c5c6c87f43/plugin-packs/postcss-preset-env
        // postcssPresetEnv,
      ],
    },
  },
  build: {
    rollupOptions: {
      output: {
        entryFileNames: "assets/[name].js",
      },
    },
  },
});
