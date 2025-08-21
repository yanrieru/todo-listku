// src/components/FilterButtons.jsx
import React from "react";
import { FilterType } from "../types/todo";

interface FilterProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  className?: string;
}

function Filter({ currentFilter, onFilterChange, className = "" }: FilterProps) {
  const filters: { key: FilterType; label: string }[] = [
    { key: "all", label: "All" },
    { key: "active", label: "Active" },
    { key: "completed", label: "Completed" },
  ];

  return (
    <div className={`flex gap-2 mb-1 ${className}`}>
      {filters.map((f) => (
        <button
          key={f.key}
          onClick={() => onFilterChange(f.key)}
          className={`
            px-5 py-3 rounded-full text-sm font-medium transition-all duration-200
            ${currentFilter === f.key 
              ? "bg-blue-500 text-white shadow-sm" 
              : "bg-gray-200 text-gray-700 hover:text-white-300"}
          `}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}

export default Filter;
