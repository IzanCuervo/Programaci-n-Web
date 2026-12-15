import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

//Configuración de Vitest. Solo le enseñamos el atajo @/ que usamos en los imports, que apunta a la carpeta src
export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    //Los tests prueban lógica de servidor (funciones y la API), así que corren en Node y no hace falta simular un navegador
    environment: "node",
  },
});
