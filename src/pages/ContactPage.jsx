import { useReducer, useState } from 'react';

const estadoInicial = {
  nombre: '',
  email: '',
  mensaje: ''
};

const reducer = (estado, accion) => {
  switch (accion.type) {
    case 'ACTUALIZAR_CAMPO':
      return { ...estado, [accion.campo]: accion.valor };
    case 'RESET':
      return estadoInicial;
    default:
      return estado;
  }
};

const ContactPage = () => {
  const [formulario, dispatch] = useReducer(reducer, estadoInicial);
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);

  // Función para validar campos individuales
  const validarCampo = (nombreCampo, valor) => {
    let error = '';
    if (nombreCampo === 'nombre' && valor.trim().length < 3) {
      error = 'El nombre debe tener al menos 3 caracteres.';
    }
    if (nombreCampo === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(valor)) {
        error = 'El formato del email no es válido.';
      }
    }
    if (nombreCampo === 'mensaje' && valor.trim().length < 10) {
      error = 'El mensaje debe tener al menos 10 caracteres.';
    }
    return error;
  };

  const handleChange = (e) => {
    dispatch({ 
      type: 'ACTUALIZAR_CAMPO', 
      campo: e.target.name, 
      valor: e.target.value 
    });
  };

  const handleBlur = (e) => {
    const error = validarCampo(e.target.name, e.target.value);
    setErrores({ ...errores, [e.target.name]: error });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); 

    const errorNombre = validarCampo('nombre', formulario.nombre);
    const errorEmail = validarCampo('email', formulario.email);
    const errorMensaje = validarCampo('mensaje', formulario.mensaje);

    if (errorNombre || errorEmail || errorMensaje) {
      setErrores({ nombre: errorNombre, email: errorEmail, mensaje: errorMensaje });
      return; 
    }

    setEnviado(true);
    dispatch({ type: 'RESET' }); 
    setErrores({}); 

    setTimeout(() => {
      setEnviado(false);
    }, 3000);
  };

  return (
    <div className="container mt-4 animate__animated animate__fadeIn" style={{ maxWidth: '600px' }}>
      <h2 className="mb-2 fw-bold border-bottom pb-2">Contacto</h2>
      
      {/* Texto introductorio agregado */}
      <p className="text-muted mb-4">
        ¿Buscás sumar un Analista de Sistemas a tu equipo o tenés alguna consulta? Dejame un mensaje y me pongo en contacto.
      </p>
      
      {enviado && (
        <div className="alert alert-success" role="alert">
          ¡Mensaje enviado con éxito! Te responderé a la brevedad.
        </div>
      )}

      <form onSubmit={handleSubmit} className="card p-4 shadow-sm bg-transparent">
        
        {/* Campo Nombre */}
        <div className="mb-3">
          <label htmlFor="nombre" className="form-label">Nombre Completo</label>
          <input
            type="text"
            className={`form-control ${errores.nombre ? 'is-invalid' : formulario.nombre ? 'is-valid' : ''}`}
            id="nombre"
            name="nombre"
            placeholder="Ej: Juan Pérez"
            value={formulario.nombre}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
        </div>

        {/* Campo Email */}
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Correo Electrónico</label>
          <input
            type="email"
            className={`form-control ${errores.email ? 'is-invalid' : formulario.email ? 'is-valid' : ''}`}
            id="email"
            name="email"
            placeholder="ejemplo@correo.com"
            value={formulario.email}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errores.email && <div className="invalid-feedback">{errores.email}</div>}
        </div>

        {/* Campo Mensaje */}
        <div className="mb-4">
          <label htmlFor="mensaje" className="form-label">Mensaje</label>
          <textarea
            className={`form-control ${errores.mensaje ? 'is-invalid' : formulario.mensaje ? 'is-valid' : ''}`}
            id="mensaje"
            name="mensaje"
            rows="4"
            placeholder="Escribe tu mensaje aquí..."
            value={formulario.mensaje}
            onChange={handleChange}
            onBlur={handleBlur}
          ></textarea>
          {errores.mensaje && <div className="invalid-feedback">{errores.mensaje}</div>}
        </div>

        <button type="submit" className="btn btn-primary w-100 fw-bold">
          Enviar Mensaje
        </button>

        <button 
          type="button" 
          className="btn btn-outline-secondary w-100 mt-2"
          onClick={() => { dispatch({ type: 'RESET' }); setErrores({}); }}
        >
          Limpiar Formulario
        </button>
      </form>
    </div>
  );
};

export default ContactPage;