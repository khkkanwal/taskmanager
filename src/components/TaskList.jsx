import React, { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";

function TaskList() {
  const { tasks, dispatch } = useContext(TaskContext);
  const [search, setSearch] = useState("");

  // Filter tasks based on search query (case-insensitive)
  const filteredTasks = tasks.filter((task) =>
    task.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mt-5">
      {/* Search Input */}
      <input
        type="text"
        className="w-full mb-3 p-2 border rounded"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredTasks.length === 0 ? (
        <p className="text-gray-500">No tasks found.</p>
      ) : (
        <ul className="space-y-2">
          {filteredTasks.map((task) => (
            <li
              key={task.id}
              className="flex justify-between items-center p-2 border rounded"
              style={{
                textDecoration: task.completed ? "line-through" : "none",
              }}
            >
              <span>{task.text}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => dispatch({ type: "TOGGLE", payload: task.id })}
                  className="bg-green-500 text-white px-2 py-1 rounded-sm"
                >
                  {task.completed ? "Undo" : "Complete"}
                </button>
                <button
                  onClick={() => dispatch({ type: "DELETE", payload: task.id })}
                  className="bg-red-500 text-white px-2 py-1 rounded-sm"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;
