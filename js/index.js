const hamburguer = document.getElementById("hamburguer");
const navbar = document.querySelector(".navbar");

hamburguer.addEventListener("click", () => {
  // Alterna visibilidade do menu
  navbar.classList.toggle("displayNone");

  // Alterna o ícone
  if (navbar.classList.contains("displayNone")) {
    hamburguer.classList.remove("ri-close-line");
    hamburguer.classList.add("ri-menu-line");
  } else {
    hamburguer.classList.remove("ri-menu-line");
    hamburguer.classList.add("ri-close-line");
  }
});

document.querySelectorAll(".navbar a").forEach((link) => {
  link.addEventListener("click", () => {
    navbar.classList.add("displayNone");
    hamburguer.classList.remove("ri-close-line");
    hamburguer.classList.add("ri-menu-line");
  });
});

// Corrige o estado do menu ao redimensionar
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    // no desktop, menu sempre visível e ícone de menu normal
    navbar.classList.remove("displayNone");
    hamburguer.classList.remove("ri-close-line");
    hamburguer.classList.add("ri-menu-line");
  } else {
    // no mobile, volta a usar o estado padrão (fechado)
    navbar.classList.add("displayNone");
  }
});
