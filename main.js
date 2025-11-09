document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Gracias por contactarte con TechFix. Pronto te responderemos.");
  this.reset();
});