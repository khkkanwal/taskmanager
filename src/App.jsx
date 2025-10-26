import { useState, useReducer } from "react";
import "./App.css";
import { TaskInput, TaskList } from "./components";
import { TaskProvider } from "./context/TaskContext";

function App() {
  return (
    <TaskProvider>
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="w-full max-w-lg bg-white p-6 rounded-lg shadow-md">
          <TaskInput />
          <TaskList />
        </div>
      </div>
    </TaskProvider>
  );
}

export default App;
