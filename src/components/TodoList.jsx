import TodoItem from "./TodoItem";

function TodoList({ tasks, filter, deleteTask, toggleComplete, editTask }) {
  if (tasks.length === 0) {
    return <p className="emptyState">No tasks to show</p>;
  }

  return (
    <div className="taskList">
      {tasks.map((t) => (
        <TodoItem
          key={t.id}
          task={t}
          filter={filter}
          deleteTask={deleteTask}
          toggleComplete={toggleComplete}
          editTask={editTask}
        />
      ))}
    </div>
  );
}

export default TodoList;
