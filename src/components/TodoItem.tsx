import React, { useState } from "react";
import { Todo } from "../types/todo";
import { IoMdSave } from "react-icons/io";
import { MdCancel } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";

interface TodoItemProps {
  todo: Todo;
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
  onEdit: (id: number, newText:string) => void;
}
export default function TodoItem({ todo, onDelete, onToggle, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [newText, setNewText] = useState<string>(todo.text);

  const handleSave = () => {
    if (newText.trim() !== "") {
      onEdit(todo.id, newText);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setNewText(todo.text);
    setIsEditing(false);
  };

  return (
    <div className={`
      bg-white border border-gray-200 rounded-full p-4 transition-all duration-200 shadow-sm
    `}>
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="w-4 h-4 text-blue-400 border-gray-300 rounded
                     focus:ring-blue-400"
        />

        <div className="flex-1 min-w-0">
          {isEditing ? (
            <input
              type="text"
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSave();
                if (e.key === 'Escape') handleCancel();
              }}
              className="w-full px-2 border border-gray-400 rounded-xl
                         focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
              autoFocus
            />
          ) : (
            <span 
            className={`block break-words font-bold transition-all duration-200 ${todo.completed ? 'line-through' : 'no-underline'}`}
              style={{
                color: todo.completed ? '#9CA3AF' : '#1F2937',
                textDecorationColor: todo.completed ? '#9CA3AF' : 'transparent'
              }}
            >
              {todo.text}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                className="px-3 py-1 text-sm font-medium text-green-600 hover:bg-green-50 rounded
                           transition-colors duration-200"
              >
                <IoMdSave className="text-xl"/>
              </button>
              <button
                onClick={handleCancel}
                className="px-3 py-1 text-sm font-medium text-red-500 hover:bg-red-50 rounded
                           transition-colors duration-200"
              >
                <MdCancel className="text-xl"/>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="px-3 py-1 text-sm font-medium text-yellow-500 hover:bg-yellow-50 rounded
                           transition-colors duration-200"
              >
                <FaEdit className="text-xl"/>
              </button>
              <button
                onClick={() => onDelete(todo.id)}
                className="px-3 py-1 text-sm font-medium text-red-500 hover:bg-red-50 rounded
                           transition-colors duration-200"
              >
                <FaTrash className="text-xl" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}