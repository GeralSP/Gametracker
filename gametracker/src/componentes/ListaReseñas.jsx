import React, { useState } from "react";

function ListaResenas({ resenas = [], onActualizar }) {
  const [autor, setAutor] = useState("");
  const [comentario, setComentario] = useState("");
  const [juegoId, setJuegoId] = useState("");

  
  const handleSubmit = async (e) => {
    e.preventDefault();

    const newAutor = autor.trim();
    const newComentario = comentario.trim();

    if (!newAutor || !newComentario) {
      alert("Completa autor y comentario.");
      return;
    }

    const nuevo = {
      autor: newAutor,
      comentario: newComentario,
      
      ...(juegoId ? { juegoId } : {})
    };

    try {
      const res = await fetch("http://localhost:4000/api/resenas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevo)
      });

      if (!res.ok) throw new Error("Error al crear reseña");

      
      setAutor("");
      setComentario("");
      setJuegoId("");

      
      if (typeof onActualizar === "function") onActualizar();
    } catch (err) {
      console.error(err);
      alert("No se pudo enviar la reseña. Revisa la consola.");
    }
  };

  
  const handleEliminar = async (id) => {
    if (!confirm("¿Eliminar esta reseña?")) return;

    try {
      const res = await fetch(`http://localhost:4000/api/resenas/${id}`, {
        method: "DELETE"
      });
      if (!res.ok) throw new Error("Error al eliminar reseña");
      if (typeof onActualizar === "function") onActualizar();
    } catch (err) {
      console.error(err);
      alert("No se pudo eliminar la reseña.");
    }
  };

  return (
    <div>
      <h3>Reseñas</h3>

      {resenas.length === 0 ? (
        <p>No hay reseñas todavía.</p>
      ) : (
        <ul style={{ paddingLeft: 0, listStyle: "none" }}>
          {resenas.map((r) => (
            <li key={r.id ?? r._id ?? `${r.autor}-${r.comentario.slice(0,10)}`} style={{
              border: "1px solid #e5e7eb",
              padding: "10px",
              borderRadius: "8px",
              marginBottom: "8px",
              background: "#ffffff"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                <div>
                  <strong>{r.autor}</strong>
                  {r.juegoId ? <span> — Juego: {r.juegoId}</span> : null}
                  <p style={{ margin: "6px 0 0" }}>{r.comentario}</p>
                </div>
                {r.id || r._id ? (
                  <button onClick={() => handleEliminar(r.id ?? r._id)} style={{
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    color: "#ef4444",
                    fontWeight: "600"
                  }}>Eliminar</button>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}

      <h4>Agregar reseña</h4>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "8px", maxWidth: 420 }}>
        <input
          placeholder="Autor"
          value={autor}
          onChange={(e) => setAutor(e.target.value)}
          required
        />
        <input
          placeholder="ID del juego (opcional)"
          value={juegoId}
          onChange={(e) => setJuegoId(e.target.value)}
        />
        <textarea
          placeholder="Comentario"
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
          rows={4}
          required
        />
        <button type="submit">Enviar reseña</button>
      </form>
    </div>
  );
}

export default ListaResenas;
