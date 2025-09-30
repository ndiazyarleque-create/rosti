AOS.init({duration: 1000, once: true});
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  if(form){
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Gracias por tu mensaje. Nos pondremos en contacto pronto.");
      form.reset();
    });
  }
});