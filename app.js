const filters = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('[data-category]');
const results = document.querySelector('#resultados');

for (const filter of filters) {
  filter.addEventListener('click', () => {
    for (const item of filters) {
      item.setAttribute('aria-pressed', String(item === filter));
    }
    let count = 0;
    for (const card of cards) {
      card.hidden = filter.dataset.filter !== 'todos' &&
        card.dataset.category !== filter.dataset.filter;
      if (!card.hidden) count++;
    }
    results.textContent = count === 1 ? '1 servicio disponible' : count + ' servicios disponibles';
  });
}

const form = document.querySelector('#solicitud');
const service = document.querySelector('#servicio');
const date = document.querySelector('#dia');
const period = document.querySelector('#franja');
const summary = document.querySelector('#resumen');
const summaryDetails = document.querySelector('#detalle');

function localDate() {
  const now = new Date();
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map(part => String(part).padStart(2, '0')).join('-');
}

function validateDate() {
  date.min = localDate();
  const day = date.value ? new Date(date.value + 'T12:00:00').getDay() : -1;
  date.setCustomValidity(day === 0 || day === 6 ? 'Elegí un día de lunes a viernes.' : '');
}

function editRequest() {
  summary.hidden = true;
  form.hidden = false;
  service.focus();
}

validateDate();
date.addEventListener('input', validateDate);
date.addEventListener('focus', validateDate);

for (const button of document.querySelectorAll('.pick')) {
  button.addEventListener('click', () => {
    service.value = button.dataset.service;
    editRequest();
  });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  validateDate();
  if (!form.reportValidity()) return;
  const selected = new Intl.DateTimeFormat('es-AR', { dateStyle: 'full' })
    .format(new Date(date.value + 'T12:00:00'));
  summaryDetails.textContent = service.value + ' · ' + selected + ' · ' + period.value;
  form.hidden = true;
  summary.hidden = false;
  summary.focus();
});

document.querySelector('#editar').addEventListener('click', editRequest);
