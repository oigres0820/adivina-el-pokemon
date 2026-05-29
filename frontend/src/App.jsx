import { useState } from "react";

function App() {
  const [nombre, setNombre] = useState("");
  const [mensaje, setMensaje] = useState("Haz clic en iniciar");
  const [pistas, setPistas] = useState(null);
  const [imagen, setImagen] = useState("");

  const iniciarJuego = async () => {
    const res = await fetch("/api/start");
    const data = await res.json();

    setMensaje(data.mensaje);
    setPistas(data.pistas);
    setImagen("");
    setNombre("");
  };

  const verificar = async () => {
    const res = await fetch("/api/guess", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ nombre })
    });

    const data = await res.json();

    setMensaje(data.mensaje);
    setImagen(data.imagen);
  };

  const estiloBoton = {
    padding: "12px 20px",
    margin: "10px",
    border: "none",
    borderRadius: "10px",
    backgroundColor: "#ff4757",
    color: "white",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold"
  };

  return (
    <div style={{
      textAlign: "center",
      minHeight: "100vh",
      background: "#1e272e",
      color: "white",
      padding: "40px"
    }}>
      <h1>🎮 Adivina el Pokémon</h1>

      <p>{mensaje}</p>

      <button style={estiloBoton} onClick={iniciarJuego}>
        Nuevo Pokémon
      </button>

      {pistas && (
        <div style={{
          background: "#2f3640",
          padding: "20px",
          borderRadius: "15px",
          margin: "20px auto",
          width: "300px"
        }}>
          <p><strong>ID:</strong> {pistas.id}</p>
          <p><strong>Tipos:</strong> {pistas.tipos.join(", ")}</p>
          <p><strong>Altura:</strong> {pistas.altura}</p>
          <p><strong>Peso:</strong> {pistas.peso}</p>
        </div>
      )}

      <input
        type="text"
        placeholder="Escribe el nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        style={{
          padding: "12px",
          borderRadius: "10px",
          border: "none",
          width: "250px"
        }}
      />

      <br />

      <button style={estiloBoton} onClick={verificar}>
        Adivinar
      </button>

      {imagen && (
        <div>
          <img src={imagen} alt="pokemon" width="200" />
        </div>
      )}
    </div>
  );
}

export default App;