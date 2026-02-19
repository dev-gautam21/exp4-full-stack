import { useContext, useMemo } from "react";
import { AppContext } from "../context/AppContext";
import CardComponent from "../components/CardComponent";

function Analytics() {
  const { state } = useContext(AppContext);

  // Advanced useMemo calculating multiple stats
  const stats = useMemo(() => {
    const total = state.favorites.length;
    const maxCapacity = 10;
    const capacityPercentage = Math.round((total / maxCapacity) * 100);
    const recent = total > 0 ? state.favorites[total - 1] : "None";
    
    return { total, maxCapacity, capacityPercentage, recent };
  }, [state.favorites]);

  return (
    <div className="section-container">
      <h1 className="dashboard-title">Favorites Analytics</h1>
      <p className="muted mb-5">Real-time tracking of your saved portfolio items.</p>

      <div className="dashboard-grid">
        <CardComponent title="Total Saved">
          <h2 style={{ fontSize: "3rem", color: "var(--accent)" }}>{stats.total}</h2>
          <p className="muted">Projects currently in memory</p>
        </CardComponent>

        <CardComponent title="Most Recent Addition">
          <h4 className="mt-3" style={{ color: "var(--text-main)" }}>
            {stats.recent}
          </h4>
        </CardComponent>

        <CardComponent title="Storage Capacity">
          <h2 className="mb-2">{stats.capacityPercentage}%</h2>
          {/* CSS-only Progress Bar */}
          <div style={{ width: "100%", backgroundColor: "var(--card-border)", height: "8px", borderRadius: "4px", overflow: "hidden" }}>
            <div style={{ width: `${stats.capacityPercentage}%`, backgroundColor: "var(--accent)", height: "100%", transition: "width 0.4s ease" }}></div>
          </div>
          <p className="muted mt-2 small">{stats.total} out of {stats.maxCapacity} slots used</p>
        </CardComponent>
      </div>
    </div>
  );
}

export default Analytics;