import { ChevronLeft, ChevronRight } from "lucide-react";

type TaskCardProps = {
  text: string;
  isLeftDisabled?: boolean;
  isRightDisabled?: boolean;
  onLeftClick?: () => void;
  onRightClick?: () => void;
};

export function TaskCard({
  text,
  isLeftDisabled = false,
  isRightDisabled = false,
  onLeftClick,
  onRightClick,
}: TaskCardProps) {
  return (
    <div className="flex items-center justify-center gap-2 shadow-lg p-6 rounded-lg">
      <button
        className={`w-8 h-8 bg-red-500 rounded flex items-center justify-center ${
          isLeftDisabled ? "opacity-50 cursor-not-allowed" : ""
        }`}
        onClick={onLeftClick}
        disabled={isLeftDisabled}
      >
        <ChevronLeft className="w-4 h-4 text-white" />
      </button>
      <span className="text-black text-center flex-1">{text}</span>
      <button
        className={`w-8 h-8 bg-green-700 rounded flex items-center justify-center ${
          isRightDisabled ? "opacity-50 cursor-not-allowed" : ""
        }`}
        onClick={onRightClick}
        disabled={isRightDisabled}
      >
        <ChevronRight className="w-4 h-4 text-white" />
      </button>
    </div>
  );
}
