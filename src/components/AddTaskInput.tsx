import { Plus } from "lucide-react";
import { useState } from "react";

export function AddTaskInput({
  onAddTask,
}: {
  onAddTask: (text: string) => void;
}) {
  const [taskText, setTaskText] = useState("");
  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={taskText}
        placeholder="Add Task"
        className="flex-1 px-4 py-2 border border-black rounded-lg bg-white text-black placeholder-gray-500"
        onChange={(e) => setTaskText(e.target.value)}
      />
      <button
        className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center"
        onClick={() => {
          if (taskText.trim() === "") return;
          onAddTask(taskText);
          setTaskText("");
        }}
      >
        <Plus className="w-5 h-5 text-white" />
      </button>
    </div>
  );
}
