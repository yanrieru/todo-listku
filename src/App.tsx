import { useEffect, useState } from "react";
import TodoList from "./components/TodoList";
import TodoForm from "./components/TodoForm";
import Filter from "./components/Filter";
import SearchBar from "./components/SearchBar";
import "./index.css";
import { motion } from "framer-motion";
import type { Todo, FilterType } from "./types/todo";
import { FaTrash } from "react-icons/fa";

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

  const totalTodos = todos.length;
  const completedTodos = todos.filter((t) => t.completed).length;
  const progress = totalTodos > 0 ? (completedTodos / totalTodos) * 100 : 0;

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
    const byStatus = filter === "active" ? todos.filter((t) => !t.completed) : filter === "completed" ? todos.filter((t) => t.completed) : todos;

    const q = searchQuery.trim().toLowerCase();
    if (!q) return byStatus;
    return byStatus.filter((t) => t.text.toLowerCase().includes(q));
  };

  const clearCompleted = () => {
    const updatedTodos = todos.filter((todo) => !todo.completed);
    saveTodos(updatedTodos);
  };

  return (
    <div className="min-h-screen bg-gray-200 py-10 px-4">
      <div className="max-w-md md:max-w-lg lg:max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold font-montserrat text-center mb-8 text-blue-500">To-do List</h1>

        <TodoForm addTodo={addTodo} />

        <div className="mt-3 mb-2 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <SearchBar value={searchQuery} onChange={setSearchQuery} onClear={() => setSearchQuery("")} className="w-full md:max-w-sm" />

          <Filter currentFilter={filter} onFilterChange={changeFilter} className="w-auto" />
        </div>

        <div className="w-16/17 bg-gray-300 rounded-full h-4 relative mx-auto mb-3">
          <motion.div
            className="bg-blue-500 h-4 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 15,
            }}
          />
          <span
            className={`absolute top-1/2 text-xs font-bold transform -translate-y-1/2 ${progress < 10 ? "text-gray-800" : "text-white"}`}
            style={{
              left: progress < 10 ? "10px" : `${progress}%`, // kalau kecil, fix posisinya
              transform: progress < 10 ? "translateY(-5%)" : "translate(-110%, -5%)",
            }}
          >
            {Math.round(progress)}%
          </span>
        </div>

        <TodoList todos={getFilteredTodos()} deleteTodo={deleteTodo} toggleTodo={toggleTodo} editTodo={editTodo} />

        {/* Floating Button pakai framer-motion */}
        <motion.button
          drag
          dragConstraints={{ top: -500, left: -500, right: 500, bottom: 500 }}
          dragElastic={0.2}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={clearCompleted}
          className="z-50 fixed bottom-6 right-6 px-4 py-4 rounded-full shadow-lg bg-red-500 text-white hover:bg-red-600"
        >
           <FaTrash className="text-xl" />
        </motion.button>
      </div>
    </div>
  );
}

export default App;
