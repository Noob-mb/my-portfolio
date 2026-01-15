import React from "react";

function Projects() {
  const projects = [
    { name: "Portfolio Website", desc: "Personal portfolio built with React." },
    { name: "To-Do App", desc: "Simple CRUD app using React & Node." },
    { name: "E-commerce Demo", desc: "Basic shopping site using MERN stack." }
  ];

  return (
    <section id="projects" className="projects">
      <h2>My Projects</h2>
      <div className="project-list">
        {projects.map((p, i) => (
          <div className="project" key={i}>
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
