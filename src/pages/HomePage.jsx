import { Link } from 'react-router-dom';
import SkillBadge from '../components/SkillBadge';
import miFoto from '../assets/FotoParaCV.png'; 

const HomePage = () => {
  const datos = {
    nombre: "Angel Amador Ceballos Martinez",
    titulo: "Analista en sistemas",
    skills: ["React", "JavaScript", "HTML5", "CSS3", "Bootstrap", "Git"]
  };

  return (
    <div className="text-center mt-5 animate__animated animate__fadeIn">
      <img 
        src={miFoto} 
        alt="Foto de perfil de Angel Ceballos" 
        className="rounded-circle mb-4 border border-3 border-primary shadow"
        style={{ width: '200px', height: '200px', objectFit: 'cover' }}
      />
      
      <h1 className="display-4 fw-bold">{datos.nombre}</h1>
      <p className="lead fs-3 text-secondary">{datos.titulo}</p>

      <div className="mt-4">
        <h4 className="text-muted">Mis Habilidades Principales:</h4>
        <div className="d-flex justify-content-center flex-wrap mt-3">
          {datos.skills.map((skill, index) => (
            <SkillBadge key={index} nombre={skill} />
          ))}
        </div>
      </div>

      <div className="mt-5 mb-5">
        <Link to="/contact" className="btn btn-primary btn-lg fw-bold px-4 shadow-sm">
          ¡Contactame!
        </Link>
      </div>
    </div>
  );
};

export default HomePage;