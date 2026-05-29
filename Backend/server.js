const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3000;

let pokemonActual = null;

// Obtener Pokémon aleatorio
app.get("/api/start", async (req, res) => {
    try {
        const id = Math.floor(Math.random() * 151) + 1;

        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const data = await response.json();

        pokemonActual = {
            nombre: data.name,
            id: data.id,
            tipos: data.types.map(t => t.type.name),
            altura: data.height,
            peso: data.weight,
            imagen: data.sprites.front_default
        };

        res.json({
            mensaje: "Nuevo Pokémon cargado",
            pistas: {
                id: pokemonActual.id,
                tipos: pokemonActual.tipos,
                altura: pokemonActual.altura,
                peso: pokemonActual.peso
            }
        });

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al cargar Pokémon"
        });
    }
});

// Verificar respuesta
app.post("/api/guess", (req, res) => {
    const { nombre } = req.body;

    if (!pokemonActual) {
        return res.status(400).json({
            mensaje: "Primero inicia el juego"
        });
    }

    const correcto =
        nombre.toLowerCase() === pokemonActual.nombre.toLowerCase();

    res.json({
        correcto,
        mensaje: correcto
            ? `¡Correcto! Era ${pokemonActual.nombre}`
            : `Incorrecto. Era ${pokemonActual.nombre}`,
        imagen: pokemonActual.imagen
    });
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en puerto ${PORT}`);
});