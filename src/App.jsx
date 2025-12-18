import { useEffect, useState } from "react";
import AddTask from "./compenents/AddTask";
import Tasks from "./compenents/Tasks";
import { v4 } from "uuid";

function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );

  function onTaskClick(taskId) {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task
      )
    );
  }

  function onDeleteTaskClick(taskId) {
    setTasks(tasks.filter((task) => task.id !== taskId));
  }

  function onAddTaskSubmit(title, description) {
    setTasks([
      ...tasks,
      {
        id: v4(),
        title,
        description,
        isCompleted: false,
      },
    ]);
  }

  // salvar no localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div className="min-h-screen w-full bg-slate-950 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-lg shadow-xl p-6 space-y-6">
        <h1 className="text-2xl font-semibold text-slate-100 text-center tracking-wide">
          Gerenciador de Tarefas
        </h1>

        <AddTask onAddTaskSubmit={onAddTaskSubmit} />

        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          onDeleteTaskClick={onDeleteTaskClick}
        />
      </div>
    </div>
  );
}

export default App;
