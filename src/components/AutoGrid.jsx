function AutoGrid() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Auto-Fit Grid</h1>

      <div className="grid">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="card"></div>
        ))}
      </div>
    </div>
  );
}

export default AutoGrid;