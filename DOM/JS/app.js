// ======== Datos de juegos ========
const juegos = [
  {
    nombre: "Cyber Rebellion",
    genero: "Acción / Sci-Fi",
    descripcion: "Hackea el sistema y libera el futuro en esta aventura de neón.",
    precio: "$49.99",
    img: "img/game1.jpg",
  },
  {
    nombre: "Dragonfall Online",
    genero: "MMORPG / Fantasía",
    descripcion: "Únete a clanes y conquista reinos en un universo de dragones.",
    precio: "$59.99",
    img: "img/game2.jpg",
  },
  {
    nombre: "Echoes of Time",
    genero: "Aventura / Puzzle",
    descripcion: "Manipula el tiempo para resolver acertijos y salvar el mundo.",
    precio: "$39.99",
    img: "img/game3.jpg",
  },
];

// ======== Renderizado dinámico ========
const contenedor = document.getElementById("listaJuegos");

function renderizarJuegos() {
  contenedor.innerHTML = "";
  juegos.forEach((juego) => {
    const div = document.createElement("div");
    div.className =
      "bg-[#1e293b] rounded-lg overflow-hidden shadow-lg card-hover";

    div.innerHTML = `
      <img src="${juego.img}" alt="${juego.nombre}" class="w-full h-56 object-cover">
      <div class="p-5">
        <h3 class="text-2xl font-bold text-[#06b6d4]">${juego.nombre}</h3>
        <p class="text-sm text-[#9333ea]">${juego.genero}</p>
        <p class="mt-2 text-gray-300">${juego.descripcion}</p>
        <p class="mt-3 font-bold text-[#06b6d4]">${juego.precio}</p>
      </div>
    `;
    contenedor.appendChild(div);
  });
}
renderizarJuegos();

// ======== Modo oscuro ========
const btn = document.getElementById("modoOscuro");
btn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  btn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// ======== Formulario ========
document.getElementById("formulario").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("🎮 ¡Mensaje enviado! Gracias por contactar a NeonVerse.");
  e.target.reset();
});

// ======== Año automático ========
document.getElementById("year").textContent = new Date().getFullYear();
