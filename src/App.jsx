import AddProject from "./components/AddProject";
import ProjectList from "./components/ProjectList";
import SearchBar from "./components/SearchBar";
import useProjects from "./hooks/useProjects";

export default function App() {
  const { projects, addProject, deleteProject, search, setSearch } = useProjects();

  return (
    <div className="container">
      <h1>Personal Project Showcase App</h1>

      <AddProject onAdd={addProject} />
      <SearchBar search={search} setSearch={setSearch} />
      <ProjectList projects={projects} onDelete={deleteProject} />
    </div>
  );
}