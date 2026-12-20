// Calculadora del Plan Colectivo (página de Emermédica). Lee las tarifas de las tablas de #precios,
// así basta con actualizar la tabla cuando cambie la tarifa.
(function () {
  var caja = document.getElementById('calculadora');
  if (!caja) return;
  var tablas = document.querySelectorAll('#precios dl.precios');
  var personas = document.getElementById('c-personas');
  var modo = document.getElementById('c-modo');
  var salida = caja.querySelector('.calc-resultado');
  var pesos = function (n) { return '$' + Math.round(n).toLocaleString('es-CO') + ' COP'; };

  function rangos(dl) {
    return Array.prototype.map.call(dl.querySelectorAll('div'), function (fila) {
      var texto = fila.querySelector('dt').textContent.toLowerCase();
      var n = (texto.match(/\d+/g) || []).map(Number);
      var precio = Number(fila.querySelector('dd').textContent.replace(/\D/g, ''));
      if (/más de/.test(texto)) return { min: n[0] + 1, max: Infinity, precio: precio };
      if (/o más/.test(texto)) return { min: n[0], max: Infinity, precio: precio };
      return { min: n[0], max: n[1], precio: precio };
    });
  }

  function calcular() {
    var cant = Math.floor(Number(personas.value));
    var tabla = rangos(tablas[Number(modo.value)] || tablas[0]);
    var minimo = Math.min.apply(null, tabla.map(function (r) { return r.min; }));
    if (!cant || cant < minimo) {
      salida.innerHTML = 'El Plan Colectivo se abre desde <strong>' + minimo + ' personas</strong>.';
      return;
    }
    var fila = tabla.filter(function (r) { return cant >= r.min && cant <= r.max; })[0];
    if (!fila) { salida.textContent = 'Escríbame y le cotizo ese número de personas.'; return; }
    salida.innerHTML = cant + ' personas × ' + pesos(fila.precio) + ' = <strong>' + pesos(cant * fila.precio) +
      ' al mes</strong>';
  }

  personas.addEventListener('input', calcular);
  modo.addEventListener('change', calcular);
  calcular();
})();
