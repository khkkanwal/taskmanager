import React, { useState, useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function TaskInput() {
  const { tasks, dispatch } = useContext(TaskContext);
  let [task, setTask] = useState("");
  function handleSubmit() {
    if (task.trim() === "") return;
    console.log("Dispatching ADD:", task);
    dispatch({ type: "ADD", payload: task });
    setTask("");
  }
  function handleKeyDown(e) {
    if (e.key === "Enter") {
      handleSubmit();
    }
  }
  return (
    <div className="flex border">
      <input
        type="text"
        className="w-96 h-[50px] rounded-md px-2"
        placeholder="Enter your task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button
        className="w-24 h-[50px] text-white bg-black"
        style={{ borderRadius: "0px" }}
        onClick={handleSubmit}
      >
        Add Task
      </button>
    </div>
  );
}

export default TaskInput;
