export default function ProjectItem({ project, onDelete }) {
  return (
    <div className="project-item">
      <button onClick={() => onDelete(project.id)}>✕</button>

      <div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </div>
  );
}