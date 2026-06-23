/*
  Semana 11 - Proyecto a revisar
  Verificador de participación comunitaria

  IMPORTANTE PARA ESTUDIANTES:
  Este archivo contiene errores intencionales. El objetivo NO es borrar todo el código,
  sino diagnosticar los bugs, priorizarlos, corregirlos y comprobar que el sistema funciona.
*/

const estadoAplicacion = {
  registros: []
};

function normalizarTexto(valor) {
  return String(valor).trim();
}

function validarEmail(email) {
  const regexEmail = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;
  return regexEmail.test(email);
}

function validarDatos(datos) {
  const errores = [];
  const telefonoSoloDigitos = datos.telefono.replace(/\D/g, '');

  if (!datos.nombre || datos.nombre.length < 3) {
    errores.push('El nombre debe tener al menos 3 caracteres.');
  }

  if (!telefonoSoloDigitos || telefonoSoloDigitos.length < 10) {
    errores.push('El teléfono debe tener al menos 10 dígitos numéricos.');
  }

  if (Number.isNaN(datos.edad) || datos.edad < 12 || datos.edad > 80) {
    errores.push('La edad debe estar entre 12 y 80 años.');
  }

  if (Number.isNaN(datos.asistencia) || datos.asistencia < 0 || datos.asistencia > 100) {
    errores.push('La asistencia debe estar entre 0 y 100.');
  }

  if (Number.isNaN(datos.actividades) || datos.actividades < 0 || datos.actividades > 5) {
    errores.push('Las actividades completadas deben estar entre 0 y 5.');
  }

  if (!datos.taller) {
    errores.push('Debe seleccionar un taller.');
  }

  if (datos.email !== undefined && datos.email !== '') {
    if (!validarEmail(datos.email)) {
      errores.push('El correo electrónico no tiene un formato válido.');
    }
  }

  return errores;
}

function clasificarParticipante(datos) {
  if (datos.asistencia >= 80 && datos.actividades >= 3) {
    return 'Certificado';
  } else if (datos.asistencia >= 60 && datos.actividades >= 2) {
    return 'En seguimiento';
  } else {
    return 'Requiere refuerzo';
  }
}

function calcularCupoSugerido(taller) {
  switch (taller) {
    case 'huerta':
      return 20;
    case 'programacion':
      return 15;
    case 'emprendimiento':
      return 25;
    default:
      return 10;
  }
}

function crearRegistro(datos) {
  const registro = {
    id: estadoAplicacion.registros.length + 1,
    nombre: datos.nombre,
    telefono: datos.telefono,
    edad: datos.edad,
    asistencia: datos.asistencia,
    actividades: datos.actividades,
    taller: datos.taller,
    estado: clasificarParticipante(datos),
    cupoSugerido: calcularCupoSugerido(datos.taller)
  };

  estadoAplicacion.registros.push(registro);
  return registro;
}

function obtenerClaseEstado(estado) {
  if (estado === 'Certificado') return 'ok';
  if (estado === 'En seguimiento') return 'warn';
  return 'bad';
}

function agregarFila(registro) {
  const tbody = document.getElementById('tbody-registros');
  if (!tbody) return;

  tbody.innerHTML += `
    <tr>
      <td>${registro.id}</td>
      <td>${registro.nombre}</td>
      <td>${registro.taller}</td>
      <td>${registro.asistencia}%</td>
      <td>${registro.actividades}</td>
      <td><span class="badge ${obtenerClaseEstado(registro.estado)}">${registro.estado}</span></td>
      <td>${registro.cupoSugerido}</td>
    </tr>
  `;
}

function actualizarIndicadores() {
  document.getElementById('total-registros').textContent = estadoAplicacion.registros.length;

  const certificados = estadoAplicacion.registros.filter(function (registro) {
    return registro.estado === 'Certificado';
  }).length;

  const seguimiento = estadoAplicacion.registros.filter(function (registro) {
    return registro.estado === 'En seguimiento';
  }).length;

  document.getElementById('total-certificados').textContent = certificados;
  document.getElementById('total-seguimiento').textContent = seguimiento;
}

function mostrarErrores(errores) {
  const panel = document.getElementById('mensajes');
  panel.className = 'messages error';
  panel.innerHTML = '<strong>Revisa los siguientes puntos:</strong><ul>' + errores.map(e => `<li>${e}</li>`).join('') + '</ul>';
}

function mostrarExito(registro) {
  const panel = document.getElementById('mensajes');
  panel.className = 'messages success';
  panel.textContent = `Registro creado para ${registro.nombre}. Estado: ${registro.estado}.`;
}

function leerFormulario() {
  return {
    nombre: normalizarTexto(document.getElementById('nombre').value),
    telefono: normalizarTexto(document.getElementById('telefono').value),
    edad: Number(document.getElementById('edad').value),
    asistencia: Number(document.getElementById('asistencia').value),
    actividades: Number(document.getElementById('actividades').value),
    taller: document.getElementById('taller').value,
    email: document.getElementById('email') ? normalizarTexto(document.getElementById('email').value) : ''
  };
}

function manejarEnvio(evento) {
  evento.preventDefault();

  const datos = leerFormulario();
  const errores = validarDatos(datos);

  if (errores.length === 0) {
    const registro = crearRegistro(datos);
    agregarFila(registro);
    actualizarIndicadores();
    mostrarExito(registro);
  } else {
    mostrarErrores(errores);
  }
}

function limpiarFormulario() {
  const formulario = document.getElementById('form-registro');
  if (!formulario) return;

  formulario.reset();
  const panel = document.getElementById('mensajes');
  panel.className = 'messages';
  panel.textContent = '';
}

function generarResumen(registros) {
  const nombres = registros.map(function (registro) {
    return registro.nombre;
  });

  return `Participantes: ${nombres.join(', ')}`;
}

window.QAApp = {
  estadoAplicacion,
  normalizarTexto,
  validarDatos,
  clasificarParticipante,
  calcularCupoSugerido,
  crearRegistro,
  generarResumen
};

const formulario = document.getElementById('form-registro');
const botonLimpiar = document.getElementById('btn-limpiar');

if (formulario) {
  formulario.addEventListener('submit', manejarEnvio);
}

if (botonLimpiar) {
  botonLimpiar.addEventListener('click', limpiarFormulario);
}
