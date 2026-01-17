import React, { useState } from "react";

const TaskForm = ({ addTask }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === "") return;

    addTask(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nouvelle tâche..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ width: "70%", padding: "8px" }}
      />
      <button type="submit" style={{ padding: "8px 12px", marginLeft: "5px" }}>
        Ajouter
      </button>
    </form>
  );
};

export default TaskForm;
