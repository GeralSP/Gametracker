import React from "react";
import TarjetaJuego from "./TarjetaJuego.jsx";

function BibliotecaJuegos({ juegos }) {
  if (!juegos || juegos.length === 0) {
    return <p>No hay juegos registrados.</p>;
  }

  return (
    <div style={{
      display: "flex",
      flexWrap: "wrap",
      gap: "12px"
    }}>
      {juegos.map((j) => (
        <TarjetaJuego key={j.id ?? j._id ?? j.nombre} juego={j} />
      ))}
    </div>
  );
}

export default BibliotecaJuegos;
