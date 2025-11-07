import React from "react";

function TarjetaJuego({ juego }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "16px",
      margin: "10px",
      width: "200px",
      backgroundColor: "#fff"
    }}>
      <h3>{juego.nombre}</h3>
      <p>Horas jugadas: {juego.horasJugadas}</p>
      <p>{juego.completado ? "Completado ✅" : "En progreso ⏳"}</p>
    </div>
  );
}

export default TarjetaJuego;
