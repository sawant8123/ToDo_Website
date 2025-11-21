import React, { useState } from "react";

function TodoItem({ task, filter, deleteTask, toggleComplete, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [input, setInput] = useState(task.title);

  const saveEdit = () => {
    if (input.trim() === "") return;
    editTask(task.id, input.trim());
    setIsEditing(false);
  };

  const statusDot = task.completed ? "statusDot success" : "statusDot warning";

  return (
    <div className={`todoCard ${task.completed ? "done" : ""}`}>
      <div className="todoLeft">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleComplete(task.id)}
        />
        <div className="todoInfo">
          {isEditing ? (
            <input
              className="editInput"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onBlur={saveEdit}
              onKeyDown={(e) => e.key === "Enter" && saveEdit()}
              autoFocus
            />
          ) : (
            <p className="todoTitle">{task.title}</p>
          )}
        </div>
      </div>

      <div className="todoRight">
        <span className={statusDot} />
        {isEditing ? (
          <button className="ghostBtn" onClick={saveEdit}>
            Save
          </button>
        ) : (
          <>
            <button className="ghostBtn" onClick={() => setIsEditing(true)}>
              Edit
            </button>
            <button className="ghostBtn danger" onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default TodoItem;
