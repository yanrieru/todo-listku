// src/components/TodoList.jsx
import React from "react";
import TodoItem from "./TodoItem";
import { Todo } from "../types/todo";

interface TodoListProps {
  todos: Todo[];
  deleteTodo: (id: number) => void;
  toggleTodo: (id: number) => void;
  editTodo: (id: number, newText: string) => void;
}

function TodoList({ todos, deleteTodo, toggleTodo, editTodo }: TodoListProps) {
  return (
    <div className="space-y-2">
      {todos.length === 0 ? (
        <div className="text-center py-4">
        <p className="text-gray-400 text-sm">Belum ada todo</p>
        </div>
      ) : (
        <ul className="space-y-1">
          {todos.map((todo) => (
            <li key={todo.id}>
              <TodoItem
                todo={todo}
                onDelete={deleteTodo}
                onToggle={toggleTodo}
                onEdit={editTodo}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TodoList;
