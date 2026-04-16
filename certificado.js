const inputNombre = document.getElementById('inputNombre');
const inputCurso = document.getElementById('inputCurso');
const inputFecha = document.getElementById('inputFecha');

const nombreVista = document.getElementById('nombreVista');
const cursoVista = document.getElementById('cursoVista');
const fechaVista = document.getElementById('fechaVista');
const printBtn = document.getElementById('printBtn');

const formatDate = (dateString) => {
  if (!dateString) return 'DD/MM/AAAA';
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

const updateCertificate = () => {
  const nombre = inputNombre.value.trim() || 'Nombre del alumno';
  const curso = inputCurso.value.trim() || 'Nombre del curso';
  const fecha = formatDate(inputFecha.value);

  nombreVista.innerText = nombre;
  cursoVista.innerText = curso;
  fechaVista.innerText = fecha;
};

inputNombre.addEventListener('input', updateCertificate);
inputCurso.addEventListener('input', updateCertificate);
inputFecha.addEventListener('input', updateCertificate);

printBtn.addEventListener('click', () => {
  window.print();
});

window.addEventListener('DOMContentLoaded', () => {
  const today = new Date();
  const isoDate = today.toISOString().slice(0, 10);
  inputFecha.value = isoDate;
  updateCertificate();
});
