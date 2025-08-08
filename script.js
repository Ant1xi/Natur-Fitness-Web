const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

function toggleMenu(){
  const btn = document.querySelector('.nav-toggle');
  const list = document.querySelector('.nav-list');
  const expanded = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', String(!expanded));
  list.classList.toggle('open');
}

function handleSubmit(e){
  e.preventDefault();
  const msg = document.getElementById('form-msg');
  // Aquí conectarías con backend o form service. Por ahora, simulamos OK.
  msg.textContent = "¡Gracias! Te contactaremos en breve.";
  e.target.reset();
}
