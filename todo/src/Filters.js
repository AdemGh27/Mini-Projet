import React from "react";

const Filters = ({ filter, setFilter }) => {
  return (
    <div style={{ margin: "15px 0" }}>
      <button onClick={() => setFilter("all")} disabled={filter === "all"}>
        Toutes
      </button>
      <button
        onClick={() => setFilter("active")}
        disabled={filter === "active"}
        style={{ margin: "0 5px" }}
      >
        En cours
      </button>
      <button
        onClick={() => setFilter("completed")}
        disabled={filter === "completed"}
      >
        Terminées
      </button>
    </div>
  );
};

export default Filters;
