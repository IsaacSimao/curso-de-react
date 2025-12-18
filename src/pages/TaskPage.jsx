import { ChevronLeftIcon } from "lucide-react";
import { useSearchParams, useNavigate } from "react-router-dom";

function TaskPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const title = searchParams.get("title");
  const description = searchParams.get("description");

  return (
    <div className="min-h-screen w-full bg-slate-950 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-lg shadow-xl p-6 space-y-6">
        {/* Header */}
        <div className="relative flex items-center justify-center">
          <button
            onClick={() => navigate(-1)}
            className="absolute left-0 flex items-center text-slate-400 hover:text-slate-200 transition-colors"
          >
            <ChevronLeftIcon size={22} />
          </button>

          <h1 className="text-xl font-semibold text-slate-100 tracking-wide">
            Detalhes da Tarefa
          </h1>
        </div>

        {/* Conteúdo */}
        <div className="bg-slate-950 border border-slate-800 rounded-md p-4 space-y-2">
          <h2 className="text-lg font-medium text-slate-100">{title}</h2>

          <p className="text-sm text-slate-400">{description}</p>
        </div>
      </div>
    </div>
  );
}

export default TaskPage;
