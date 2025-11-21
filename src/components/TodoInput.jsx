import React, { useRef } from "react";

function TodoInput({ addTask }) {
  const inputRef = useRef();

  const handleAdd = () => {
    const title = inputRef.current.value.trim();
    if (title === "") return;

    addTask(title);
    inputRef.current.value = "";
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <div className="todoInput">
      <div className="inputWrap">
        <span className="inputLabel">Add a new task</span>
        <input
          ref={inputRef}
          placeholder="Draft project proposal..."
          onKeyDown={onKeyDown}
        />
      </div>
      <button onClick={handleAdd}>Add Task</button>
    </div>
  );
}

export default TodoInput;
