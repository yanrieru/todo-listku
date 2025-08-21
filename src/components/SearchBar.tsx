import React from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onClear?: () => void;
  className?: string;
  inputClassName?: string;
}

export default function SearchBar({ value, onChange, onClear, className = "", inputClassName = "", }: SearchBarProps) {
  return (
    <div className={`flex w-full max-w-xl mx-auto mb-1 bg-white border border-gray-300 rounded-full shadow-sm ${className}`}>
        <input 
          type="text"
          placeholder="Search tasks..."
          value={value}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            onChange(e.target.value)
          }
          className={`flex-1 px-4 py-3 bg-transparent focus:outline-none text-gray-700 placeholder-gray-400 border-none ${inputClassName}`}
        />
            <button
            type="button"
            onClick={onClear}
            className="px-5 py-3 bg-blue-500 text-white font-medium rounded-full active:scale-95 transition-all duration-200"
            // "px-3 py-2 bg-white text-sm border border-gray-200 rounded-xl
            //            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
            Clear
        </button>               
      </div>
  );
}
