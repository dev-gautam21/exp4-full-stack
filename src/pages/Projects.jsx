import { useContext, useMemo, useState } from "react";
import { AppContext } from "../context/AppContext";
import CardComponent from "../components/CardComponent";

function Projects() {
  const { state, dispatch } = useContext(AppContext);
  const [search, setSearch] = useState("");

  const projects = [
    { title: "Dynamic Character Recognition", tech: "AI/ML • Neural Networks" },
    { title: "E-commerce Sales Dashboard", tech: "React • Context API" },
    { title: "CampusPark Smart Parking", tech: "Python • IoT" }
  ];

  // useMemo implementation for search filtering
  const filtered = useMemo(
    () =>
      projects.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase()) || 
        p.tech.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  const handleAddFavorite = (projectTitle) => {
    if (!state.favorites.includes(projectTitle)) {
      dispatch({ type: "ADD_FAVORITE", payload: projectTitle });
    }
  };

  return (
    <div className="section-container">
      <h1 className="dashboard-title">Project Directory</h1>

      <input
        className="form-control mb-5 shadow-sm"
        placeholder="🔍 Search projects by name or technology..."
        onChange={e => setSearch(e.target.value)}
      />

      <div className="dashboard-grid mb-5">
        {filtered.map((p, i) => (
          <CardComponent key={i} title={p.title}>
            <p className="muted small mb-3">{p.tech}</p>
            <button
              className="btn btn-primary w-100"
              onClick={() => handleAddFavorite(p.title)}
              disabled={state.favorites.includes(p.title)}
            >
              {state.favorites.includes(p.title) ? "✓ Saved" : "Save to Favorites"}
            </button>
          </CardComponent>
        ))}
      </div>

      <hr style={{ borderColor: "var(--card-border)", margin: "40px 0" }} />

      <h2 className="mb-4">⭐ Your Favorites</h2>

      {state.favorites.length === 0 ? (
        <div className="card text-center p-5 muted">
          No projects saved yet. Browse above to add some!
        </div>
      ) : (
        <div className="dashboard-grid">
          {state.favorites.map((fav, i) => (
            <CardComponent key={i} title={fav}>
              <button
                className="btn btn-danger w-100 mt-3"
                onClick={() => dispatch({ type: "REMOVE_FAVORITE", payload: fav })}
              >
                Remove
              </button>
            </CardComponent>
          ))}
        </div>
      )}
    </div>
  );
}

export default Projects;