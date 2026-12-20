// Menú del celular: abre y cierra la lista de secciones.
(function () {
  var barra = document.querySelector('.barra');
  var boton = barra && barra.querySelector('.menu-boton');
  if (!boton) return;
  function poner(abierto) {
    barra.classList.toggle('abierta', abierto);
    boton.setAttribute('aria-expanded', String(abierto));
    boton.textContent = abierto ? '✕ Cerrar' : '☰ Menú';
  }
  boton.addEventListener('click', function () { poner(!barra.classList.contains('abierta')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') poner(false); });
})();

// Formularios de contacto: los manda sin recargar la página y muestra el resultado ahí mismo.
document.querySelectorAll('form.formulario').forEach(function (f) {
  var boton = f.querySelector('button[type="submit"]');
  var estado = f.querySelector('.estado');
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!f.reportValidity()) return;
    boton.disabled = true;
    estado.className = 'estado';
    estado.textContent = 'Enviando…';
    fetch(f.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(f)))
    }).then(function (r) { return r.json().then(function (d) { if (!r.ok || !d.ok) throw d; }); })
      .then(function () {
        f.reset();
        estado.className = 'estado ok';
        estado.textContent = f.dataset.gracias;
      })
      .catch(function () {
        estado.className = 'estado error';
        estado.innerHTML = 'No se pudo enviar. Escríbeme directo por <a href="https://wa.me/573214292060">WhatsApp</a>.';
      })
      .then(function () { boton.disabled = false; });
  });
});
