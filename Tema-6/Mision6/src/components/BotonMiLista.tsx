"use client";

import { useState } from "react";

// Con este botón añadimos o quitamos el anime de Mi lista llamando a nuestra propia API
// Es un client component porque necesita estado y reaccionar al clic (onClick) /y eso solo puede pasar en el navegador

export default function BotonMiLista({ slug, enLista }: { slug: string; enLista: boolean }) {

    //enLista nos llega del servidor si el anime ya estaba guardado al abrir la ficha
    const [guardado, setGuardado] = useState(enLista);
    //Mientras esperamos a la API, desactivamos el botón para que no se pulse dos veces
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");

    async function cambiar() {
    setCargando(true);
    setError("");
    try {
      //Si ya está guardado lo quitamos (DELETE) y si no lo añadimos (POST)
      const respuesta = guardado ? await fetch(`/api/mi-lista/${slug}`, { method: "DELETE" })
        : await fetch("/api/mi-lista", {method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug }),});
      //fetch no falla con un 400 o un 404, así que lo comprobamos nosotros
      if (!respuesta.ok) {
        throw new Error(`La API ha respondido ${respuesta.status}`);
      }
      //Ha ido bien: cambiamos el botón al estado contrario
      setGuardado(!guardado);
    } catch {
      setError("No hemos podido actualizar tu lista. Prueba otra vez.");
    } finally {
      //Tanto si va bien como si va mal, dejamos de cargar
      setCargando(false);
    }
  }

  return (
    <div className="mt-6">
      <button
        type="button"
        onClick={cambiar}
        disabled={cargando}
        className={`cursor-pointer rounded-2xl border-2 border-b-4 px-4 py-2 font-black disabled:cursor-wait disabled:opacity-60 ${
          guardado
            ? "border-borde bg-white text-tinta hover:bg-gris-suave dark:border-borde-oscuro dark:bg-carbon dark:text-white"
            : "border-marca-oscuro bg-marca text-tinta hover:bg-marca-claro"
        }`}
      >
        {cargando ? "Guardando…" : guardado ? "✓ En mi lista (quitar)" : "＋ Añadir a mi lista"}
      </button>
      {error && <p className="mt-2 font-bold text-red-600">{error}</p>}
    </div>
  );    
}