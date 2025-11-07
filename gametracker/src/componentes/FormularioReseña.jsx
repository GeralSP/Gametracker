import React, { useState } from "react";

function FormularioJuego({ onNuevoJuego }) {
  const [nombre, setNombre] = useState("");
  const [horas, setHoras] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch("http://localhost:4000/api/games", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, horasJugadas: horas }),
      });
      setNombre("");
      setHoras("");
      onNuevoJuego(); // Actualiza lista de juegos
    } catch (error) {
      console.error("Error al agregar juego:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nombre del juego"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Horas jugadas"
        value={horas}
        onChange={(e) => setHoras(e.target.value)}
        required
      />
      <button type="submit">Agregar Juego</button>
    </form>
  );
}

export default FormularioJuego;
