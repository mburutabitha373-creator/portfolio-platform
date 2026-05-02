import { useState } from "react";
import SearchBar from "./components/SearchBar";
import AddProjectForm from "./components/AddProjectForm";
import ProjectList from "./components/ProjectList";

function App() {
  const [projects, setProjects] = useState([
    { id: 1, title: "Portfolio Website", description: "My personal site" },
    { id: 2, title: "E-commerce App", description: "Online store" }
  ]);

  const [search, setSearch] = useState("");

  function addProject(newProject) {
    setProjects([...projects, { ...newProject, id: Date.now() }]);
  }

  // ✅ DELETE FUNCTION
  function deleteProject(id) {
    setProjects(projects.filter(project => project.id !== id));
  }

  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>My Portfolio</h1>

      <SearchBar setSearch={setSearch} />
      <AddProjectForm addProject={addProject} />

      <ProjectList
        projects={filteredProjects}
        deleteProject={deleteProject}
      />
    </div>
  );
}

export default App;