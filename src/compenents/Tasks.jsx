import { ChevronsRight, Trash } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Tasks({ tasks, onTaskClick, onDeleteTaskClick }) {
  const navigate = useNavigate();

  function onSeeDetailsClick(task) {
    const query = new URLSearchParams();
    query.set("title", task.title);
    query.set("description", task.description);
    navigate(`/task?${query.toString()}`);
  }

  return (
    <ul className="space-y-3 p-4 bg-slate-300 rounded-xl shadow-inner">
      {tasks.map((task) => (
        <li
          key={task.id}
          className="flex items-center gap-2 bg-slate-400 rounded-lg px-3 py-2"
        >
          {/* Texto da tarefa */}
          <button
            onClick={() => onTaskClick(task.id)}
            className={`flex-1 text-left text-white text-sm ${
              task.isCompleted ? "line-through opacity-70" : ""
            }`}
          >
            {task.title}
          </button>

          {/* Detalhes */}
          <button
            onClick={() => onSeeDetailsClick(task)}
            className="p-2 rounded-md text-white hover:bg-slate-500 transition"
          >
            <ChevronsRight size={16} />
          </button>

          {/* Deletar */}
          <button
            type="button"
            onClick={() => onDeleteTaskClick(task.id)}
            className="p-2 rounded-md text-white hover:bg-red-500 transition"
          >
            <Trash size={16} />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default Tasks;
