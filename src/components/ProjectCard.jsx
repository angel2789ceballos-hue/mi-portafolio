import PropTypes from 'prop-types';
import SkillBadge from './SkillBadge';

const ProjectCard = ({ titulo, descripcion, imagen, tecnologias }) => {
  return (
    <div className="card h-100 shadow-sm">
      <img src={imagen} className="card-img-top" alt={`Imagen de ${titulo}`} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold">{titulo}</h5>
        <p className="card-text text-secondary flex-grow-1">{descripcion}</p>
        <div className="mt-3 border-top pt-3">
          {tecnologias.map((tech, index) => (
            <SkillBadge key={index} nombre={tech} />
          ))}
        </div>
      </div>
    </div>
  );
};

ProjectCard.propTypes = {
  titulo: PropTypes.string.isRequired,
  descripcion: PropTypes.string.isRequired,
  imagen: PropTypes.string.isRequired,
  tecnologias: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default ProjectCard;