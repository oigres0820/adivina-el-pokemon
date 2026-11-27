# 🎮 Adivina el Pokémon

Juego web donde tienes que adivinar un Pokémon de la primera generación a partir de pistas: su número en la Pokédex, sus tipos, su altura y su peso. Al responder, el juego te dice si acertaste y muestra la imagen del Pokémon.

Proyecto de práctica para aprender a conectar un **frontend en React** con un **backend en Node.js/Express** que consume una **API externa** ([PokéAPI](https://pokeapi.co/)).

## Cómo funciona

1. El frontend pide un Pokémon nuevo a `GET /api/start`.
2. El backend elige un Pokémon al azar (1 a 151), lo consulta en PokéAPI y devuelve solo las pistas, sin el nombre.
3. El jugador escribe su respuesta y el frontend la envía a `POST /api/guess`.
4. El backend compara el nombre y devuelve si es correcto, junto con la imagen.

## Tecnologías

- **Frontend:** React + Vite
- **Backend:** Node.js + Express, con CORS
- **API externa:** PokéAPI

## Estructura

```
Backend/    # servidor Express (server.js)
frontend/   # aplicación React con Vite
```

## Cómo ejecutarlo

Backend (puerto 3000):

```bash
cd Backend
npm install
node server.js
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

## Autor

Sergio Andrés Meneses Flórez — Unidades Tecnológicas de Santander (UTS)
