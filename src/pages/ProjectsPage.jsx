import { useState, useEffect } from 'react';
import ProjectCard from '../components/ProjectCard';
import proyectosData from '../data/proyectos.json';

const ProjectsPage = () => {
  const [proyectos, setProyectos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProyectos(proyectosData);
      setCargando(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="container mt-4 animate__animated animate__fadeIn">
      <h2 className="mb-4 fw-bold border-bottom pb-2">Mis Proyectos</h2>
      {cargando ? (
        <div className="d-flex justify-content-center my-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {proyectos.map((proyecto) => (
            <div className="col" key={proyecto.id}>
              <ProjectCard 
                titulo={proyecto.titulo}
                descripcion={proyecto.descripcion}
                imagen={proyecto.imagen}
                tecnologias={proyecto.tecnologias}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectsPage;