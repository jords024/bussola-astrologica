// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
// mcpPlugin() removido temporariamente para dev local no Windows — quebra em
// assertContains() por misturar separadores "/" e "\\" ao resolver routesDir.
// import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/tanstack/vite";

export default defineConfig({
  vite: {
    plugins: [],
    server: {
      host: true,
      allowedHosts: true,
      // O proxy de /__l5e para https://crassusastrologo.com.br saiu daqui.
      //
      // Ele existia porque os assets da Lovable só resolviam no storage dela.
      // Hoje nao e mais verdade em dois sentidos: os doze arquivos estao
      // commitados em public/__l5e/assets-v1/<id>/, e aquele dominio passou a
      // servir outra aplicacao, que responde {"detail":"Not Found"} em JSON.
      // Com o proxy ligado, ele interceptava o caminho ANTES de o Vite olhar
      // para public/ e toda imagem da pagina virava 404 silencioso: fundo
      // preto, sem erro vermelho no console.
      //
      // Sem o proxy, o Vite serve direto de public/, que e onde os arquivos
      // ja estao. Se um asset novo for adicionado pela Lovable e nao vier no
      // commit, ele vai faltar aqui - baixar o arquivo para public/__l5e/ e o
      // caminho certo, em vez de reapontar o proxy para um dominio que pode
      // mudar de dono outra vez.
    },
    preview: {
      allowedHosts: true,
    },
  },
  nitro: {
    preset: "node-server",
    compressPublicAssets: true,
    routeRules: {
      "/__l5e/**": { headers: { "cache-control": "public, max-age=31536000, immutable" } },
      "/assets/**": { headers: { "cache-control": "public, max-age=31536000, immutable" } },
      "/**/*.webp": { headers: { "cache-control": "public, max-age=31536000, immutable" } },
      "/**/*.png": { headers: { "cache-control": "public, max-age=31536000, immutable" } },
      "/**/*.css": { headers: { "cache-control": "public, max-age=31536000, immutable" } },
      "/**/*.js": { headers: { "cache-control": "public, max-age=31536000, immutable" } },
      "/**/*.svg": { headers: { "cache-control": "public, max-age=31536000, immutable" } },
      "/**/*.woff2": { headers: { "cache-control": "public, max-age=31536000, immutable" } },
    },
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
