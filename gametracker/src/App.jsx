import React, { useEffect, useState } from "react";
import BibliotecaJuegos from "./components/BibliotecaJuegos.jsx";
import FormularioJuego from "./components/FormularioJuego.jsx";
import ListaReseñas from "./components/ListaReseñas.jsx";


function App() {
  const [juegos, setJuegos] = useState([]);
  const [resenas, setResenas] = useState([]);


  const obtenerJuegos = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/games");
      const data = await res.json();
      setJuegos(data);
    } catch (error) {
      console.error("Error al obtener juegos:", error);
    }
  };

  // Obtener reseñas desde el backend
  const obtenerResenas = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/resenas");
      const data = await res.json();
      setResenas(data);
    } catch (error) {
      console.error("Error al obtener reseñas:", error);
    }
  };

  useEffect(() => {
    obtenerJuegos();
    obtenerResenas();
  }, []);

  return (
    <div>
      <h1>Geral GameTracker</h1>
      <FormularioJuego onNuevoJuego={obtenerJuegos} />
      <BibliotecaJuegos juegos={juegos} />
      <h2>Reseñas</h2>
      <ListaReseñas resenas={resenas} />
    </div>
  );
}

export default App;
