// Animación de barras
window.addEventListener("load", () => {
  const bars = document.querySelectorAll(".progress");

  bars.forEach(bar => {
    const width = bar.getAttribute("data-width");
    setTimeout(() => {
      bar.style.width = width;
    }, 300);
  });
});

// Animación al hacer scroll
window.addEventListener("scroll", () => {
  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    const visible = window.innerHeight - 100;

    if (top < visible) {
      el.classList.add("active");
    }
  });
});

// Botón interactivo
function mensaje() {
  alert("Gracias por tu interés, pronto estaré en contacto contigo 🚀");
}