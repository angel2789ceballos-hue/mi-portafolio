import SkillBadge from '../components/SkillBadge';

const AboutPage = () => {
  const experiencia = [
    {
      id: 1,
      puesto: "Técnico en Informática de Sistemas",
      empresa: "Municipalidad de Córdoba (Sec. de Salud y Desarrollo Humano)",
      periodo: "2024 - Presente",
      descripcion: "Soporte técnico, optimización de hardware y mantenimiento de sistemas informáticos."
    },
    {
      id: 2,
      puesto: "Asistente Administrativo",
      empresa: "Municipalidad de Córdoba (Área de Finanzas y Seguros Médicos)",
      periodo: "2022 - 2024",
      descripcion: "Gestión administrativa, manejo de documentación y asistencia financiera."
    }
  ];

  const educacion = [
    {
      id: 1,
      titulo: "Tecnicatura Superior - Analista de Sistemas",
      institucion: "Institución Cervantes",
      periodo: "Egresado Diciembre 2025"
    }
  ];

  const habilidadesAdicionales = ["Hardware y Armado de PC", "Soporte Técnico", "Mantenimiento de Sistemas", "Windows/Linux"];

  return (
    <div className="container mt-4 animate__animated animate__fadeIn">
      <h2 className="mb-4 fw-bold border-bottom pb-2">Sobre Mí</h2>
      
      <div className="row mb-5">
        <div className="col-md-12">
          <p className="lead fs-5">
            Soy un profesional de 22 años residiendo en Córdoba Capital. Me apasiona la tecnología, tanto del lado del software como del hardware. Disfruto resolver problemas complejos y optimizar sistemas para que funcionen a su máximo rendimiento.
          </p>
        </div>
      </div>

      <div className="row">
        {/* Columna de Experiencia */}
        <div className="col-md-6 mb-4">
          <h3 className="h4 mb-3 text-primary">💼 Experiencia Laboral</h3>
          {/* Renderizado condicional por si el array llega vacío */}
          {experiencia.length > 0 ? (
            <ul className="list-group list-group-flush">
              {experiencia.map((exp) => (
                <li key={exp.id} className="list-group-item bg-transparent px-0 mb-3 border-0">
                  <h5 className="mb-1 fw-bold">{exp.puesto}</h5>
                  <h6 className="text-secondary">{exp.empresa}</h6>
                  <span className="badge bg-secondary mb-2">{exp.periodo}</span>
                  <p className="mb-0">{exp.descripcion}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p>Sin experiencia previa por el momento.</p>
          )}
        </div>

        {/* Columna de Educación */}
        <div className="col-md-6 mb-4">
          <h3 className="h4 mb-3 text-primary">🎓 Educación</h3>
          {educacion.length > 0 && (
            <ul className="list-group list-group-flush mb-4">
              {educacion.map((edu) => (
                <li key={edu.id} className="list-group-item bg-transparent px-0 border-0">
                  <h5 className="mb-1 fw-bold">{edu.titulo}</h5>
                  <h6 className="text-secondary">{edu.institucion}</h6>
                  <span className="badge bg-secondary">{edu.periodo}</span>
                </li>
              ))}
            </ul>
          )}

          <h3 className="h4 mb-3 mt-4 text-primary">🛠️ Otras Habilidades</h3>
          <div className="d-flex flex-wrap">
            {habilidadesAdicionales.map((hab, index) => (
              <SkillBadge key={index} nombre={hab} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;