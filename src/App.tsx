import { useEffect, useState } from "react";
import TodoList from "./components/TodoList";
import TodoForm from "./components/TodoForm";
import Filter from "./components/Filter";
import SearchBar from "./components/SearchBar";
import './index.css';
import type { Todo, FilterType } from "./types/todo";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Load data dari localStorage saat mount
  useEffect(() => {
    const storedTodos = localStorage.getItem("todos");
    if (storedTodos) {
      try {
        const parsed: Todo[] = JSON.parse(storedTodos);
        if (Array.isArray(parsed)) {
          setTodos(parsed);
        }
      } catch (error) {
        console.error("Gagal parse todos dari localStorage", error);
      }
    }
  }, []);

  // Simpan todos ke localStorage
  const saveTodos = (newTodos: Todo[]) => {
    localStorage.setItem("todos", JSON.stringify(newTodos));
    setTodos(newTodos);
  };

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text: text,
      completed: false,
    };
    const updatedTodos = [newTodo, ...todos];
    saveTodos(updatedTodos);
  };

  const deleteTodo = (id: number) => {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    saveTodos(updatedTodos);
  };

  const toggleTodo = (id: number) => {
    const updatedTodos = todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo));
    saveTodos(updatedTodos);
  };

  const editTodo = (id: number, newText: string) => {
    const updatedTodos = todos.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo));
    saveTodos(updatedTodos);
  };

  const changeFilter = (newFilter: FilterType) => {
    setFilter(newFilter);
  };

  const getFilteredTodos = (): Todo[] => {
    const byStatus =
    filter === "active"
    ?todos.filter((t) => !t.completed)
    : filter === "completed"
    ? todos.filter((t) => t.completed)
    : todos;

    const q = searchQuery.trim().toLowerCase();
    if (!q) return byStatus;
    return byStatus.filter((t) => t.text.toLowerCase().includes(q));
  };

  // const getFilteredTodos = (): Todo[] => {
  //   switch (filter) {
  //     case "active":
  //       return todos.filter((todo) => !todo.completed);
  //     case "completed":
  //       return todos.filter((todo) => todo.completed);
  //     default:
  //       return todos;
  //   }
  // };

  return (
    <div className="min-h-screen bg-gray-200 py-10 px-4">
      <div className="max-w-md md:max-w-lg lg:max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold font-montserrat text-center mb-8 text-blue-500">
          To-do List
        </h1>

        <TodoForm addTodo={addTodo} />

        <div className="mt-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          onClear={() => setSearchQuery("")}
          className="w-full md:max-w-sm"
        />

        <Filter 
          currentFilter={filter} 
          onFilterChange={changeFilter} 
          className="w-auto"
        />
      </div>
        <TodoList 
          todos={getFilteredTodos()} 
          deleteTodo={deleteTodo} 
          toggleTodo={toggleTodo} 
          editTodo={editTodo} 
        />
      </div>
    </div>
  );
}

export default App;
