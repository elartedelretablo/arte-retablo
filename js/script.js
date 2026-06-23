console.log("JS conectado");

window.addEventListener("scroll", function(){
const navbar = document.querySelector(".navbar-custom");
if(window.scrollY > 20){
navbar.classList.add("scrolled");
} else {
navbar.classList.remove("scrolled");
}
});

document.addEventListener("DOMContentLoaded", function() {
  const enlaces = document.querySelectorAll(".navbar-nav .nav-link");
  const menu = document.getElementById("menu");
  enlaces.forEach(function(enlace) {
  enlace.addEventListener("click", function() {
  if (menu.classList.contains("show")) {
  menu.classList.remove("show"); 
  }
  });
  });
});
history.scrollRestoration = "manual";
window.addEventListener("load", () => {
  window.scrollTo(0, 0);
});
const contenedor = document.getElementById("testimonios-container");
const reviews = [
  {
    nombre: "Juan Pérez",
    rol: "Fotógrafo",
    texto: "Uso los retablos como fondo para mis sesiones y son perfectos. Muy buena calidad.",
    estrellas: 5,
    fecha: "27/03/2026",
    foto: "imagenes/persona2.jpg"
  },
  {
    nombre: "Camila Rojas",
    rol: "Emprendedora",
    texto: "Me ayudaron con la decoración de mi negocio y todo quedó increíble.",
    estrellas: 5,
    fecha: "27/03/2026",
    foto: "imagenes/persona1.jpg"
  },
  {
    nombre: "Laura Gómez",
    rol: "Diseñadora",
    texto: "Excelente calidad, acabados muy profesionales y atención muy rápida.",
    estrellas: 4,
    fecha: "26/03/2026",
    foto: "imagenes/persona4.jpg"
  },
  {
    nombre: "Carlos Ruiz",
    rol: "Arquitecto",
    texto: "Perfecto para proyectos de interiores, muy buen detalle artístico.",
    estrellas: 5,
    fecha: "25/03/2026",
    foto: "imagenes/persona3.jpg"
  },
  {
    nombre: "Sofía Méndez",
    rol: "Decoradora",
    texto: "Los retablos transforman completamente los espacios, son hermosos.",
    estrellas: 5,
    fecha: "24/03/2026",
    foto: "imagenes/persona5.jpg"
  },
  {
    nombre: "Diego López",
    rol: "Artista",
    texto: "Calidad excelente y acabados únicos, totalmente recomendados.",
    estrellas: 4,
    fecha: "23/03/2026",
    foto: "imagenes/persona6.jpg"
  }
];
function mezclar(arr){
  return arr.sort(() => Math.random() - 0.5);
}
const seleccionados = mezclar(reviews).slice(0, 4);
seleccionados.forEach(r => {
  let stars = "★".repeat(r.estrellas);
  contenedor.innerHTML += `
    <div class="col-md-6 mb-3">
    <div class="review-card">
    <div class="review-header">
    <div class="review-avatar">
    <img src="${r.foto}" alt="${r.nombre}">
    </div>
    <div class="review-name">
    ${r.nombre} - ${r.rol}
    </div>
    </div>
    <div class="review-meta">
    <div class="review-stars">${stars}</div>
    <div class="review-date">${r.fecha}</div>
    </div>
    <div class="review-text">
    ${r.texto}
    </div>
    <div class="review-actions">
    <span>¿Te resultó útil?</span>
    <button class="review-btn yes-btn">Sí</button>
    <button class="review-btn no-btn">No</button>
    </div>
    </div>
    </div>
  `;
});
document.addEventListener("click", function(e){
  if(!e.target.classList.contains("yes-btn") &&
  !e.target.classList.contains("no-btn")) return;
  const card = e.target.closest(".review-card");
  const yesBtn = card.querySelector(".yes-btn");
  const noBtn = card.querySelector(".no-btn");
  if(card.dataset.voted) return;
  card.dataset.voted = "true";
  if(e.target.classList.contains("yes-btn")){
    yesBtn.classList.add("active");
    noBtn.style.opacity = "0.4";
    noBtn.disabled = true;
  }
  if(e.target.classList.contains("no-btn")){
    noBtn.classList.add("active");
    yesBtn.style.opacity = "0.4";
    yesBtn.disabled = true;
  }
  yesBtn.disabled = true;
  noBtn.disabled = true;
});
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();

  let nombre = document.getElementById("nombre").value;
  let correo = document.getElementById("correo").value;
  let mensaje = document.getElementById("mensaje").value;

  let telefono = "573042586937"; // tu número SIN +

  let texto = `Hola, soy ${nombre} ${mensaje}`;

  let url = `https://wa.me/573042586937?text=${texto}`;

  window.open(url, "_blank");
});