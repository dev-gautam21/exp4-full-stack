function FilterBar({ setSearch }) {
  return (
    <input
      className="form-control mb-3"
      placeholder="Search projects..."
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}

export default FilterBar;
