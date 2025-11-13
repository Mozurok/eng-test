import { ColumnTitle } from "./components/ColumnTitle";
import { TaskCard } from "./components/TaskCard";
import { AddTaskInput } from "./components/AddTaskInput";
import { useState, useMemo, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";

type TaskStatus = "toDo" | "inProgress" | "done";

type Task = {
  id: string;
  text: string;
  status: TaskStatus;
};

type TasksState = {
  toDo: Task[];
  inProgress: Task[];
  done: Task[];
};

export function ChallengeComponent() {
  const [tasks, setTasks] = useState<TasksState>({
    toDo: [{ id: uuidv4(), text: "Mow The lawn", status: "toDo" }],
    inProgress: [{ id: uuidv4(), text: "Pull Weeds", status: "inProgress" }],
    done: [{ id: uuidv4(), text: "Rake the leaves", status: "done" }],
  });

  const handleAddTask = useCallback((text: string) => {
    setTasks((prevTasks) => ({
      ...prevTasks,
      toDo: [...prevTasks.toDo, { id: uuidv4(), text, status: "toDo" }],
    }));
  }, []);

  const filteredTasks = useMemo(() => {
    return {
      toDo: tasks.toDo.filter((task) => task.status === "toDo"),
      inProgress: tasks.inProgress.filter(
        (task) => task.status === "inProgress"
      ),
      done: tasks.done.filter((task) => task.status === "done"),
    };
  }, [tasks]);

  const handleMoveTask = useCallback(
    (taskId: string, newStatus: TaskStatus, oldStatus: TaskStatus) => {
      setTasks((prevTasks) => {
        const updatedTasks = { ...prevTasks };
        const selectedTask = updatedTasks[oldStatus].filter(
          (task) => task.id === taskId
        );
        const filteredOldTasks = updatedTasks[oldStatus].filter(
          (task) => task.id !== taskId
        );
        Object.assign(selectedTask[0], { status: newStatus });
        return {
          ...updatedTasks,
          [newStatus]: [...updatedTasks[newStatus], selectedTask[0]],
          [oldStatus]: filteredOldTasks,
        };
      });
    },
    [tasks]
  );

  return (
    <div className="h-screen p-8 rounded-lg">
      <div className="flex gap-6 h-full">
        <div className="flex flex-col flex-1">
          <div className="bg-white rounded-lg shadow-lg border border-gray-100 p-6 mb-4 text-center">
            <ColumnTitle title="To Do" />
            {filteredTasks.toDo.map((task) => (
              <TaskCard
                key={task.id}
                text={task.text}
                isLeftDisabled={true}
                onRightClick={() =>
                  handleMoveTask(task.id, "inProgress", "toDo")
                }
              />
            ))}
          </div>
          <AddTaskInput onAddTask={handleAddTask} />
        </div>
        <div className="flex flex-col flex-1">
          <div className="bg-white rounded-lg shadow-lg border border-gray-100 p-6 text-center">
            <ColumnTitle title="In Progress" />
            {filteredTasks.inProgress.map((task) => (
              <TaskCard
                key={task.id}
                text={task.text}
                onRightClick={() =>
                  handleMoveTask(task.id, "done", "inProgress")
                }
                onLeftClick={() =>
                  handleMoveTask(task.id, "toDo", "inProgress")
                }
              />
            ))}
          </div>
        </div>
        <div className="flex flex-col flex-1">
          <div className="bg-white rounded-lg shadow-lg border border-gray-100 p-6 text-center">
            <ColumnTitle title="Done" />
            {filteredTasks.done.map((task) => (
              <TaskCard
                key={task.id}
                text={task.text}
                isRightDisabled={true}
                onLeftClick={() =>
                  handleMoveTask(task.id, "inProgress", "done")
                }
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
