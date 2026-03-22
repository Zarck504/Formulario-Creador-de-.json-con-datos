import React, { useState } from 'react';
import Swal from 'sweetalert2'; // Importar SweetAlert2
import './Formulario.css';

const Formulario = () => {
  const [matricula, setMatricula] = useState('');
  const [nombre, setNombre] = useState('');
  const [carrera, setCarrera] = useState('');
  const [fechaNacimiento, setFechaNacimiento] = useState('');
  const [sexo, setSexo] = useState('');
  const [error, setError] = useState('');

  // Función para validar la matrícula (solo números)
  const validarMatricula = (valor) => {
    const regex = /^[0-9]+$/; // Solo números
    return regex.test(valor);
  };

  // Función para validar el nombre (solo letras y espacios)
  const validarNombre = (valor) => {
    const regex = /^[A-Za-zÁáÉéÍíÓóÚúÜüÑñ\s]+$/; // Solo letras y espacios
    return regex.test(valor);
  };

  // Función para calcular la edad a partir de la fecha de nacimiento
  const calcularEdad = (fecha) => {
    const hoy = new Date();
    const fechaNac = new Date(fecha);
    let edad = hoy.getFullYear() - fechaNac.getFullYear();
    const mes = hoy.getMonth() - fechaNac.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNac.getDate())) {
      edad--;
    }

    return edad;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validar que todos los campos estén llenos
    if (!matricula || !nombre || !carrera || !fechaNacimiento || !sexo) {
      setError('Todos los campos son obligatorios');
      return;
    }

    // Validar la matrícula (solo números)
    if (!validarMatricula(matricula)) {
      setError('La matrícula solo puede contener números');
      return;
    }

    // Validar el nombre (solo letras)
    if (!validarNombre(nombre)) {
      setError('El nombre solo puede contener letras');
      return;
    }

    // Validar la edad (mayor de 16 años)
    const edad = calcularEdad(fechaNacimiento);
    if (edad < 16) {
      Swal.fire({
        title: 'Error',
        text: 'Debes ser mayor de 16 años para registrarte',
        icon: 'error',
        confirmButtonText: 'Aceptar',
        confirmButtonColor: 'aqua', // Cambiar el color del botón
        customClass: {
        popup: 'mi-alerta-personalizada',
      },
      });
      return;
    }

    // Si todo está correcto, generar el JSON
    const datos = {
      matricula,
      nombre,
      carrera,
      fechaNacimiento,
      sexo,
    };

    const jsonDatos = JSON.stringify(datos, null, 2);

    // Crear un Blob con los datos JSON
    const blob = new Blob([jsonDatos], { type: 'application/json' });

    // Crear un enlace de descarga
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'datos.json'; // Nombre del archivo
    link.click();

    // Mostrar alerta de SweetAlert2
    Swal.fire({
      title: 'Éxito',
      text: 'Sus datos han sido procesados exitosamente',
      icon: 'success',
      confirmButtonText: 'Aceptar',
      confirmButtonColor: 'aqua', // Cambiar el color del botón
      customClass: {
        popup: 'mi-alerta-personalizada', // Clase CSS personalizada
      },
    });

    // Limpiar el formulario
    setMatricula('');
    setNombre('');
    setCarrera('');
    setFechaNacimiento('');
    setSexo('');
    setError('');
  };

  const handleCancel = () => {
    setMatricula('');
    setNombre('');
    setCarrera('');
    setFechaNacimiento('');
    setSexo('');
    setError('');
  };

  return (
    <div className="contenedor-principal">
      {/* Video de fondo */}
      <video autoPlay loop muted className="video-fondo">
        <source src="/videos/fondo.mp4" type="video/mp4" />
        Tu navegador no soporta videos HTML5.
      </video>

      {/* Contenedor semitransparente */}
      <div className="contenedor-formulario">
        <h2 className='titulo-contenedor'>Formulario de Registro</h2>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <div>
            <label>Matrícula:</label>
            <input
              type="text"
              value={matricula}
              onChange={(e) => setMatricula(e.target.value)}
              onInput={(e) => {
                if (!validarMatricula(e.target.value)) {
                  e.target.value = e.target.value.replace(/[^0-9]/g, ''); // Eliminar caracteres no numéricos
                }
              }}
            />
          </div>
          <div>
            <label>Nombre:</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              onInput={(e) => {
                if (!validarNombre(e.target.value)) {
                  e.target.value = e.target.value.replace(/[^A-Za-zÁáÉéÍíÓóÚúÜüÑñ\s]/g, ''); // Eliminar caracteres no alfabéticos
                }
              }}
            />
          </div>
          <div>
            <label>Carrera:</label>
            <select value={carrera} onChange={(e) => setCarrera(e.target.value)}>
              <option value="">Selecciona una carrera</option>
              <option value="Ingeniería en Sistemas">Ingeniería en Sistemas</option>
              <option value="Ingeniería Civil">Ingeniería Civil</option>
              <option value="Medicina">Medicina</option>
            </select>
          </div>
          <div>
            <label>Fecha de Nacimiento:</label>
            <input
              type="date"
              value={fechaNacimiento}
              onChange={(e) => setFechaNacimiento(e.target.value)}
            />
          </div>
          <div>
            <label>Sexo:</label>
            <select value={sexo} onChange={(e) => setSexo(e.target.value)}>
              <option value="">Selecciona tu sexo</option>
              <option value="Masculino">Masculino</option>
              <option value="Femenino">Femenino</option>
              <option value="Otro">Otro</option>
            </select>|
          </div>
          <div className="botones">
            <button type="submit">Aceptar</button>
            <button type="button" onClick={handleCancel}>Cancelar</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Formulario;