import React from "react";
import "./App.css";
import TodoInput from "./components/TodoInput";
import Filters from "./components/Filters";
import TodoList from "./components/TodoList";
import useTodos from "./hooks/useTodos";

function App() {
  const {
    filter,
    setFilter,
    filteredTasks,
    addTask,
    deleteTask,
    toggleComplete,
    editTask,
  } = useTodos();

  return (






































    <div className="app-shell">
      <div className="main-grid">
        <div className="left-stack">
          <header className="hero">
            <nav className="hero__nav">
              <span className="logo">Todo App</span>
              <div className="hero__pill">
                <span>{filteredTasks.length}</span>
                <p>Active Items</p>
              </div>
            </nav>
            <div className="hero__text">
              <p className="eyebrow">Productivity</p>
              <h1>Stay on top of your day</h1>
              <p className="subtitle">
                Organize, prioritize, and tick off tasks with ease.
              </p>
            </div>
          </header>

          <section className="panel controls">
            <Filters filter={filter} setFilter={setFilter} />
            <TodoInput addTask={addTask} />
          </section>
        </div>

        <section className="panel task-panel">
          <div className="panel__header">
            <h4>Tasks</h4>
            <span>{filteredTasks.length} items</span>
          </div>
          <TodoList
            tasks={filteredTasks}
            filter={filter}
            deleteTask={deleteTask}
            toggleComplete={toggleComplete}
            editTask={editTask}
          />
        </section>
      </div>
    </div>
  );
}

export default App;
