function Filters({ filter, setFilter }) {
  return (
    <div className="filterTabs">
      <button
        className={`filterBtn ${filter === "all" ? "active" : ""}`}
        onClick={() => setFilter("all")}
      >
        All Tasks
      </button>
      <button
        className={`filterBtn ${filter === "pending" ? "active" : ""}`}
        onClick={() => setFilter("pending")}
      >
        Pending
      </button>
      <button
        className={`filterBtn ${filter === "completed" ? "active" : ""}`}
        onClick={() => setFilter("completed")}
      >
        Completed
      </button>
    </div>
  );
}

export default Filters;
