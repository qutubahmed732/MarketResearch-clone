"use client"
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";

interface CarouselControlProps {
  onLeftClick: () => void;
  onRightClick: () => void;
  isLeftDisabled: boolean;
  isRightDisabled: boolean;
  scrollProgress?: number;
  onProgressChange?: (value: number) => void;
}

export default function CarouselControl({
  onLeftClick,
  onRightClick,
  isLeftDisabled,
  isRightDisabled,
  scrollProgress = 0,
  onProgressChange
}: CarouselControlProps) {
  return (
    <div className="flex items-center gap-3 md:hidden w-full">
      <div className="flex-1">
        <style>{`
          input[type="range"] {
            width: 100%;
            height: 4px;
            -webkit-appearance: none;
            appearance: none;
            background: #e5e7eb;
            border-radius: 5px;
            outline: none;
            cursor: pointer;
            position: relative;
          }

          input[type="range"]::-webkit-slider-runnable-track {
            background: linear-gradient(
              to right,
              #ef4444 0%,
              #ef4444 ${scrollProgress}%,
              #e5e7eb ${scrollProgress}%,
              #e5e7eb 100%
            );
            height: 4px;
            border-radius: 5px;
          }

          input[type="range"]::-moz-range-track {
            background: linear-gradient(
              to right,
              #ef4444 0%,
              #ef4444 ${scrollProgress}%,
              #e5e7eb ${scrollProgress}%,
              #e5e7eb 100%
            );
            height: 4px;
            border-radius: 5px;
            border: none;
          }

          input[type="range"]::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 0;
            height: 0;
            background: transparent;
            cursor: pointer;
            border: none;
          }

          input[type="range"]::-moz-range-thumb {
            width: 0;
            height: 0;
            background: transparent;
            cursor: pointer;
            border: none;
          }
        `}</style>

        <input
          type="range"
          min="0"
          max="100"
          value={scrollProgress}
          onChange={(e) => onProgressChange?.(Number(e.target.value))}
          className="flex-1"
        />
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          disabled={isLeftDisabled}
          onClick={onLeftClick}
          className={`rounded-full p-1 transition-colors ${
            isLeftDisabled
              ? "bg-gray-300 cursor-not-allowed text-gray-500"
              : "bg-[#E0F0FF] cursor-pointer hover:bg-[#188eff] hover:text-white"
          }`}
        >
          <FaAngleLeft size={16} />
        </button>

        <button
          disabled={isRightDisabled}
          onClick={onRightClick}
          className={`rounded-full p-1 transition-colors ${
            isRightDisabled
              ? "bg-gray-300 cursor-not-allowed text-gray-500"
              : "bg-[#E0F0FF] cursor-pointer hover:bg-[#188eff] hover:text-white"
          }`}
        >
          <FaAngleRight size={16} />
        </button>
      </div>
    </div>
  );
}
