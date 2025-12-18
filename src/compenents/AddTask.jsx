import { useState } from "react";
function AddTask({ onAddTaskSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  return (
    <div className="space-y-4 p-4 bg-slate-300 rounded-xl shadow flex flex-col">
      {" "}
      <input
        type="text"
        placeholder="Digite o título da tarefa"
        className="px-4 py-2 rounded-md border border-slate-400 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-slate-500"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />{" "}
      <input
        type="text"
        placeholder="Digite a descrição da tarefa"
        className="px-4 py-2 rounded-md border border-slate-400 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-slate-500"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />{" "}
      <button
        onClick={() => {
          //Verificar se os dados estão preenchidos
          if (!title.trim()) {
            return alert(
              "Prencha os dados da tarefa antes de adicionar, seu animal!"
            );
          }

          onAddTaskSubmit(title, description);
          setTitle("");
          setDescription("");
        }}
        className="bg-slate-500 text-white py-2 rounded-md font-medium hover:bg-slate-600 transition"
      >
        Adicionar
      </button>
    </div>
  );
}
export default AddTask;
