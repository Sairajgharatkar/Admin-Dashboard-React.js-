import { useState } from "react";
import "./Todo.css";

const emptyTask = {
  task: "",
  due: "Today"
};

export default function Todo({ addTodo, deleteTodo, goTo, todos, toggleTodo, updateTodo }) {
  const [taskForm, setTaskForm] = useState(emptyTask);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(emptyTask);

  const submitTask = (event) => {
    event.preventDefault();
    if (!taskForm.task.trim()) {
      return;
    }
    addTodo({ task: taskForm.task.trim(), due: taskForm.due });
    setTaskForm(emptyTask);
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditForm({ task: todo.task, due: todo.due });
  };

  const saveEdit = (event) => {
    event.preventDefault();
    updateTodo(editingId, editForm);
    setEditingId(null);
  };

  return (
    <section className="todo-page">
      <div className="page-heading">
        <div>
          <p>Tasks</p>
          <h2>Todo</h2>
        </div>
        <button className="page-action" onClick={() => goTo("dashboard")} type="button">Back Dashboard</button>
      </div>
      <form className="todo-form" onSubmit={submitTask}>
        <input
          onChange={(event) => setTaskForm((current) => ({ ...current, task: event.target.value }))}
          placeholder="Add new task"
          value={taskForm.task}
        />
        <input
          onChange={(event) => setTaskForm((current) => ({ ...current, due: event.target.value }))}
          placeholder="Due date"
          value={taskForm.due}
        />
        <button type="submit">Add Task</button>
      </form>
      <div className="todo-board">
        {todos.map((todo) => (
          <article className="todo-item" key={todo.id}>
            {editingId === todo.id ? (
              <form className="todo-edit-form" onSubmit={saveEdit}>
                <input onChange={(event) => setEditForm((current) => ({ ...current, task: event.target.value }))} value={editForm.task} />
                <input onChange={(event) => setEditForm((current) => ({ ...current, due: event.target.value }))} value={editForm.due} />
                <button type="submit">Save</button>
                <button onClick={() => setEditingId(null)} type="button">Cancel</button>
              </form>
            ) : (
              <>
                <input checked={todo.done} onChange={() => toggleTodo(todo.id)} type="checkbox" />
                <span className={todo.done ? "done" : ""}>{todo.task}</span>
                <small>{todo.due}</small>
                <div className="todo-actions">
                  <button onClick={() => startEdit(todo)} type="button">Update</button>
                  <button onClick={() => deleteTodo(todo.id)} type="button">Delete</button>
                </div>
              </>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
