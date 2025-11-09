document.getElementById("adsForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const plataforma = document.getElementById("plataforma").value;
  const nicho = document.getElementById("nicho").value;
  const presupuesto = document.getElementById("presupuesto").value;
  const nombre = document.getElementById("nombre").value;
  const negocio = document.getElementById("negocio").value;
  const whatsapp = document.getElementById("whatsapp").value;

  const message = `Hola! Mi nombre es ${nombre}.%0AQuiero consultar por ${plataforma}.%0ANicho: ${nicho}.%0APresupuesto mensual: ${presupuesto}.%0ANegocio: ${negocio}.%0AMi número de contacto es ${whatsapp}.`;
  const url = `https://wa.me/543794332820?text=${message}`;
  window.open(url, "_blank");
});

// Animación de aparición
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});
