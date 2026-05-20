import { Link } from 'react-router-dom';
import SkillBadge from '../components/SkillBadge';

const HomePage = () => {
  const datos = {
    nombre: "Angel Amador Ceballos Martinez",
    titulo: "Analista en sistemas",
    skills: ["React", "JavaScript", "HTML5", "CSS3", "Bootstrap", "Git"]
  };

  return (
    <div className="text-center mt-5">
      <img 
        src="https://via.placeholder.com/150" 
        alt="Foto de perfil" 
        className="rounded-circle mb-4 border border-3 border-primary"
      />
      
      <h1 className="display-4 fw-bold">{datos.nombre}</h1>
      <p className="lead fs-3 text-secondary">{datos.titulo}</p>

      <div className="mt-4">
        <h4>Mis Habilidades Principales:</h4>
        <div className="d-flex justify-content-center flex-wrap mt-3">
          {datos.skills.map((skill, index) => (
            <SkillBadge key={index} nombre={skill} />
          ))}
        </div>
      </div>

      <div className="mt-5">
        <Link to="/contact" className="btn btn-primary btn-lg">
          ¡Contactame!
        </Link>
      </div>
    </div>
  );
};

export default HomePage;