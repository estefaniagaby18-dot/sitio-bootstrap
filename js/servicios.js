(function () {
  var d = document;
  var modal = d.getElementById('detalle-paquete');
  if (!modal) return;

  var paquetes = {
    '1': {
      titulo: 'Opción 1',
      imagen: 'assets/servicio-cabanas.jpeg',
      alt: 'Cabaña de Espeletia Lodge entre los árboles',
      descripcion: 'Descanso y conexión con el entorno natural en cabañas confortables.',
      inclusiones: ['Habitación', 'Desayuno'],
      precio: '$38,25 USD'
    },
    '2': {
      titulo: 'Opción 2',
      imagen: 'assets/servicio-familiar.jpeg',
      alt: 'Columpio panorámico en el paisaje del páramo',
      descripcion: 'Una experiencia cómoda para compartir con toda la familia.',
      inclusiones: ['Habitación', 'Cena', 'Bebida Soft'],
      precio: '$55,25 USD'
    },
    '3': {
      titulo: 'Opción 3',
      imagen: 'assets/servicio-premium.jpeg',
      alt: 'Jacuzzi con vista panorámica al páramo',
      descripcion: 'Experiencia de lujo con hidromasaje, vista panorámica y atención exclusiva.',
      inclusiones: ['Habitación', 'Almuerzo a la carta con bebida', 'Cena con bebida Soft', 'Desayuno'],
      precio: '$73,60 USD'
    },
    '4': {
      titulo: 'Opción 4',
      imagen: 'assets/servicio-desayuno.jpeg',
      alt: 'Desayuno tradicional servido en Espeletia Lodge',
      descripcion: 'Desayunos típicos, almuerzos de la casa y merienda campestre tradicional.',
      inclusiones: ['Habitación con Jacuzzi', 'Almuerzo a la carta con bebida', 'Cena con bebida Soft', 'Desayuno'],
      precio: '$80,96 USD'
    }
  };

  var setText = function (selector, value) {
    modal.querySelector(selector).textContent = value;
  };

  modal.addEventListener('show.bs.modal', function (event) {
    var trigger = event.relatedTarget;
    var paquete = trigger && paquetes[trigger.getAttribute('data-paquete')];
    if (!paquete) {
      console.error('No se encontró el paquete solicitado para mostrar su detalle.');
      event.preventDefault();
      return;
    }

    setText('[data-detalle-titulo]', paquete.titulo);
    setText('[data-detalle-precio]', paquete.precio);
    setText('[data-detalle-descripcion]', paquete.descripcion);
    setText('[data-detalle-duracion]', '1 día');
    setText('[data-detalle-ubicacion]', 'Reserva Ecológica El Ángel');

    var imagen = modal.querySelector('[data-detalle-imagen]');
    imagen.src = paquete.imagen;
    imagen.alt = paquete.alt;

    var lista = modal.querySelector('[data-detalle-inclusiones]');
    lista.textContent = '';
    paquete.inclusiones.forEach(function (inclusion) {
      var item = d.createElement('li');
      var icono = d.createElement('i');
      icono.className = 'bi bi-check-circle-fill';
      icono.setAttribute('aria-hidden', 'true');
      item.appendChild(icono);
      item.appendChild(d.createTextNode(inclusion));
      lista.appendChild(item);
    });
  });
})();
