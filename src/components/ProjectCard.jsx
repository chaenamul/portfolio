import { Link } from 'react-router-dom';
import ImageBox from './ImageBox.jsx';
import Text from './Text.jsx';
import { projectDate } from '../data/projects.js';

export default function ProjectCard({ project }) {
  return (
    <Link to={`/projects/${project.slug}`} className="project-card">
      <ImageBox src={project.thumbnail} label="대표 이미지" alt={project.title} className="project-card__image" fit={project.thumbnailFit} />
      <div className="project-card__body">
        <div className="project-card__meta">
          <span>
            {project.category} ·{' '}
            <span className="nowrap">
              <Text>{projectDate(project)}</Text>
            </span>
          </span>
          {project.badge && <span className="badge">{project.badge}</span>}
        </div>
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__summary">
          <Text>{project.summary}</Text>
        </p>
        {project.tags?.length > 0 && (
          <ul className="tags">
            {project.tags.map((tag, i) => (
              <li key={i}>
                <Text>{tag}</Text>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  );
}
