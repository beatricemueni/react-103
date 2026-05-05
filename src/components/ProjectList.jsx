import ProjectItem from "./ProjectItem";

export default function ProjectList({ projects, onDelete }) {
  return (
    <div className="card">
      {projects.length === 0 ? (
        <p>No projects found</p>
      ) : (
        projects.map((project) => (
          <ProjectItem
            key={project.id}
            project={project}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
}